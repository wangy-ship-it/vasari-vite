import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as d3 from 'd3';
import { artists } from '../../data/artists';
import { influences } from '../../data/influences';
import type { Period, InfluenceType } from '../../data/types';
import './InfluenceGraph.css';

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  period: Period;
  connectionCount: number;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  type: InfluenceType;
  description?: string;
}

interface InfluenceGraphProps {
  filterPeriod?: Period | 'all';
  highlightArtist?: string;
}

export function InfluenceGraph({ filterPeriod = 'all', highlightArtist = '' }: InfluenceGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    content: string;
  }>({ visible: false, x: 0, y: 0, content: '' });

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 600;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    // Create nodes from ALL artists (matching timeline), filtered by period
    let relevantArtists = filterPeriod === 'all'
      ? [...artists]
      : artists.filter((a) => a.period === filterPeriod);

    const relevantIds = new Set(relevantArtists.map((a) => a.id));

    const nodes: GraphNode[] = relevantArtists.map((a) => ({
      id: a.id,
      name: a.name,
      period: a.period,
      connectionCount: influences.filter(
        (inf) => inf.from === a.id || inf.to === a.id
      ).length,
    }));

    const links: GraphLink[] = influences
      .filter((inf) => relevantIds.has(inf.from) && relevantIds.has(inf.to))
      .map((inf) => ({
        source: inf.from,
        target: inf.to,
        type: inf.type,
        description: inf.description,
      }));

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    // Add zoom behavior
    const g = svg.append('g');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Create arrow markers for different link types
    const defs = svg.append('defs');

    ['master-student', 'stylistic'].forEach((type) => {
      defs
        .append('marker')
        .attr('id', `arrow-${type}`)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 20)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('fill', type === 'master-student' ? '#c9a227' : '#c4654a')
        .attr('d', 'M0,-5L10,0L0,5');
    });

    // Color scale for periods
    const periodColors: Record<Period, string> = {
      prima: '#b8952a',
      seconda: '#c4654a',
      terza: '#1e3a6e',
    };

    // Create force simulation
    const simulation = d3
      .forceSimulation<GraphNode>(nodes)
      .force(
        'link',
        d3
          .forceLink<GraphNode, GraphLink>(links)
          .id((d) => d.id)
          .distance(100)
      )
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40));

    // Helper function to get artist name from node
    const getArtistName = (node: GraphNode | string): string => {
      if (typeof node === 'string') {
        const artist = nodes.find(n => n.id === node);
        return artist?.name || node;
      }
      return node.name;
    };

    // Draw links
    const link = g
      .append('g')
      .attr('class', 'links')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('class', (d) => `link link-${d.type}`)
      .attr('stroke', (d) => {
        switch (d.type) {
          case 'master-student':
            return '#c9a227';
          case 'stylistic':
            return '#c4654a';
          case 'collaborator':
            return '#5a7247';
          default:
            return '#6b5f56';
        }
      })
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', (d) =>
        d.type === 'stylistic' ? '5,5' : d.type === 'collaborator' ? '2,2' : 'none'
      )
      .attr('marker-end', (d) =>
        d.type !== 'collaborator' ? `url(#arrow-${d.type})` : ''
      )
      .attr('opacity', 0.6)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d) {
        d3.select(this).attr('stroke-width', 4).attr('opacity', 1);
        const sourceName = getArtistName(d.source as GraphNode);
        const targetName = getArtistName(d.target as GraphNode);
        const content = d.description || `${sourceName} influenced ${targetName}`;
        setTooltip({
          visible: true,
          x: event.pageX,
          y: event.pageY,
          content,
        });
      })
      .on('mouseout', function () {
        d3.select(this).attr('stroke-width', 2).attr('opacity', 0.6);
        setTooltip((prev) => ({ ...prev, visible: false }));
      });

    // Draw nodes
    const node = g
      .append('g')
      .attr('class', 'nodes')
      .selectAll<SVGGElement, GraphNode>('g')
      .data(nodes)
      .join('g')
      .attr('class', 'node');

    // Add drag behavior
    const dragBehavior = d3
      .drag<SVGGElement, GraphNode>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    node.call(dragBehavior);

    // Check if node matches search
    const isHighlighted = (d: GraphNode): boolean => {
      if (!highlightArtist) return false;
      const searchLower = highlightArtist.toLowerCase();
      return d.name.toLowerCase().includes(searchLower) || d.id.toLowerCase().includes(searchLower);
    };

    // Node circles
    node
      .append('circle')
      .attr('r', (d) => 8 + d.connectionCount * 2)
      .attr('fill', (d) => periodColors[d.period])
      .attr('stroke', (d) => isHighlighted(d) ? '#00ff88' : '#f5f0e6')
      .attr('stroke-width', (d) => isHighlighted(d) ? 4 : 2)
      .attr('class', (d) => isHighlighted(d) ? 'node-highlighted' : '')
      .on('mouseover', function (event, d) {
        d3.select(this).attr('stroke', '#c9a227').attr('stroke-width', 3);
        setTooltip({
          visible: true,
          x: event.pageX,
          y: event.pageY,
          content: d.name,
        });
      })
      .on('mouseout', function (_, d) {
        d3.select(this)
          .attr('stroke', isHighlighted(d) ? '#00ff88' : '#f5f0e6')
          .attr('stroke-width', isHighlighted(d) ? 4 : 2);
        setTooltip((prev) => ({ ...prev, visible: false }));
      })
      .on('click', (_, d) => {
        navigate(`/artist/${d.id}`);
      });

    // Node labels
    node
      .append('text')
      .text((d) => d.name)
      .attr('x', 0)
      .attr('y', (d) => -(12 + d.connectionCount * 2))
      .attr('text-anchor', 'middle')
      .attr('fill', '#f5f0e6')
      .attr('font-size', '11px')
      .attr('font-family', 'Cinzel, serif')
      .attr('pointer-events', 'none');

    // Update positions on tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as GraphNode).x!)
        .attr('y1', (d) => (d.source as GraphNode).y!)
        .attr('x2', (d) => (d.target as GraphNode).x!)
        .attr('y2', (d) => (d.target as GraphNode).y!);

      node.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, [filterPeriod, highlightArtist, navigate]);

  return (
    <div className="influence-graph-container" ref={containerRef}>
      <svg ref={svgRef} className="influence-graph-svg" />
      {tooltip.visible && (
        <div
          className="graph-tooltip"
          style={{ left: tooltip.x + 10, top: tooltip.y + 10 }}
        >
          {tooltip.content}
        </div>
      )}
      <div className="graph-legend">
        <div className="legend-title">INFLUENCE TYPES</div>
        <div className="legend-item">
          <span className="legend-line master-student"></span>
          <span>Master-Student</span>
        </div>
        <div className="legend-item">
          <span className="legend-line stylistic"></span>
          <span>Stylistic</span>
        </div>
        <div className="legend-item">
          <span className="legend-line collaborator"></span>
          <span>Collaborator</span>
        </div>
        <div className="legend-title" style={{ marginTop: '1rem' }}>PERIODS</div>
        <div className="legend-item">
          <span className="legend-dot prima"></span>
          <span>Prima Eta</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot seconda"></span>
          <span>Seconda Eta</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot terza"></span>
          <span>Terza Eta</span>
        </div>
      </div>
    </div>
  );
}
