import { useMemo } from 'react';
import { artists } from '../data/artists';
import { influences, getInfluencesByArtist } from '../data/influences';
import type { Artist, Influence, Period } from '../data/types';

export interface GraphNode {
  id: string;
  name: string;
  period: Period;
  discipline: string;
  connectionCount: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: Influence['type'];
  description?: string;
}

export function useInfluenceGraph(filterPeriod?: Period) {
  const graphData = useMemo(() => {
    // Get all artist IDs that appear in influences
    const artistIdsInInfluences = new Set<string>();
    influences.forEach((inf) => {
      artistIdsInInfluences.add(inf.from);
      artistIdsInInfluences.add(inf.to);
    });

    // Filter artists by period if specified
    let relevantArtists = artists.filter((a) => artistIdsInInfluences.has(a.id));
    if (filterPeriod) {
      relevantArtists = relevantArtists.filter((a) => a.period === filterPeriod);
    }
    const relevantArtistIds = new Set(relevantArtists.map((a) => a.id));

    // Create nodes
    const nodes: GraphNode[] = relevantArtists.map((artist) => ({
      id: artist.id,
      name: artist.name,
      period: artist.period,
      discipline: artist.discipline,
      connectionCount: getInfluencesByArtist(artist.id).length,
    }));

    // Create edges (only between relevant artists)
    const edges: GraphEdge[] = influences
      .filter((inf) => relevantArtistIds.has(inf.from) && relevantArtistIds.has(inf.to))
      .map((inf) => ({
        source: inf.from,
        target: inf.to,
        type: inf.type,
        description: inf.description,
      }));

    return { nodes, edges };
  }, [filterPeriod]);

  return graphData;
}

export function useArtistConnections(artistId: string) {
  return useMemo(() => {
    const artistInfluences = getInfluencesByArtist(artistId);

    const influenced = artistInfluences
      .filter((inf) => inf.from === artistId)
      .map((inf) => {
        const artist = artists.find((a) => a.id === inf.to);
        return artist ? { artist, type: inf.type, description: inf.description } : null;
      })
      .filter((item): item is { artist: Artist; type: Influence['type']; description: string | undefined } =>
        item !== null
      );

    const influencedBy = artistInfluences
      .filter((inf) => inf.to === artistId)
      .map((inf) => {
        const artist = artists.find((a) => a.id === inf.from);
        return artist ? { artist, type: inf.type, description: inf.description } : null;
      })
      .filter((item): item is { artist: Artist; type: Influence['type']; description: string | undefined } =>
        item !== null
      );

    return { influenced, influencedBy };
  }, [artistId]);
}
