import type { Influence } from './types';

export const influences: Influence[] = [
  // Prima Era influences
  {
    id: 'cimabue-giotto',
    from: 'cimabue',
    to: 'giotto',
    type: 'master-student',
    description: 'Cimabue discovered the young Giotto drawing sheep on stones and took him as his apprentice.'
  },
  {
    id: 'giotto-simone',
    from: 'giotto',
    to: 'simone-martini',
    type: 'stylistic',
    description: 'Though developing his own elegant Gothic style, Simone was influenced by Giotto\'s naturalism.'
  },
  {
    id: 'duccio-simone',
    from: 'duccio',
    to: 'simone-martini',
    type: 'master-student',
    description: 'Simone Martini trained under Duccio and inherited the refined Sienese tradition.'
  },

  // Seconda Era influences
  {
    id: 'brunelleschi-ghiberti',
    from: 'brunelleschi',
    to: 'ghiberti',
    type: 'collaborator',
    description: 'They competed for the Baptistery doors commission; their rivalry pushed both to greatness.'
  },
  {
    id: 'ghiberti-donatello',
    from: 'ghiberti',
    to: 'donatello',
    type: 'master-student',
    description: 'Donatello trained in Ghiberti\'s workshop working on the Baptistery doors.'
  },
  {
    id: 'ghiberti-luca-robbia',
    from: 'ghiberti',
    to: 'luca-della-robbia',
    type: 'stylistic',
    description: 'Luca della Robbia studied Ghiberti\'s graceful relief style for his Cantoria.'
  },
  {
    id: 'donatello-verrocchio',
    from: 'donatello',
    to: 'verrocchio',
    type: 'stylistic',
    description: 'Verrocchio studied and built upon Donatello\'s revolutionary approach to bronze sculpture.'
  },
  {
    id: 'masaccio-fra-angelico',
    from: 'masaccio',
    to: 'fra-angelico',
    type: 'stylistic',
    description: 'Fra Angelico absorbed Masaccio\'s revolutionary use of perspective and naturalism.'
  },
  {
    id: 'masaccio-uccello',
    from: 'masaccio',
    to: 'uccello',
    type: 'stylistic',
    description: 'Uccello developed his obsessive perspective studies building on Masaccio\'s innovations.'
  },
  {
    id: 'masaccio-piero',
    from: 'masaccio',
    to: 'piero',
    type: 'stylistic',
    description: 'Piero della Francesca studied Masaccio\'s frescoes and developed their geometric clarity.'
  },
  {
    id: 'masaccio-filippo-lippi',
    from: 'masaccio',
    to: 'filippo-lippi',
    type: 'stylistic',
    description: 'Filippo Lippi was profoundly influenced by Masaccio\'s naturalism in the Brancacci Chapel.'
  },
  {
    id: 'masaccio-domenico-veneziano',
    from: 'masaccio',
    to: 'domenico-veneziano',
    type: 'stylistic',
    description: 'Domenico Veneziano absorbed Masaccio\'s spatial innovations and added luminous color.'
  },
  {
    id: 'masaccio-castagno',
    from: 'masaccio',
    to: 'andrea-del-castagno',
    type: 'stylistic',
    description: 'Andrea del Castagno developed Masaccio\'s monumental figure style with dramatic intensity.'
  },
  {
    id: 'domenico-veneziano-castagno',
    from: 'domenico-veneziano',
    to: 'andrea-del-castagno',
    type: 'collaborator',
    description: 'Domenico Veneziano and Andrea del Castagno worked together on frescoes at Sant\'Egidio.'
  },
  {
    id: 'brunelleschi-masaccio',
    from: 'brunelleschi',
    to: 'masaccio',
    type: 'stylistic',
    description: 'Brunelleschi taught Masaccio the principles of linear perspective.'
  },
  {
    id: 'brunelleschi-alberti',
    from: 'brunelleschi',
    to: 'leon-battista-alberti',
    type: 'stylistic',
    description: 'Alberti dedicated his treatise on painting to Brunelleschi, whose dome inspired his theories.'
  },
  {
    id: 'filippo-lippi-botticelli',
    from: 'filippo-lippi',
    to: 'botticelli',
    type: 'master-student',
    description: 'Botticelli trained in Filippo Lippi\'s workshop and inherited his graceful line and tender Madonnas.'
  },
  {
    id: 'mantegna-botticelli',
    from: 'mantegna',
    to: 'botticelli',
    type: 'stylistic',
    description: 'Mantegna\'s mastery of classical antiquity influenced artists throughout Italy including Botticelli.'
  },
  {
    id: 'verrocchio-botticelli',
    from: 'verrocchio',
    to: 'botticelli',
    type: 'collaborator',
    description: 'Botticelli collaborated with Verrocchio\'s workshop on several projects.'
  },
  {
    id: 'ghirlandaio-michelangelo',
    from: 'ghirlandaio',
    to: 'michelangelo',
    type: 'master-student',
    description: 'The young Michelangelo briefly apprenticed in Ghirlandaio\'s workshop.'
  },
  {
    id: 'perugino-raphael',
    from: 'perugino',
    to: 'raphael',
    type: 'master-student',
    description: 'Raphael trained in Perugino\'s workshop and absorbed his graceful, harmonious style.'
  },
  {
    id: 'perugino-pinturicchio',
    from: 'perugino',
    to: 'pinturicchio',
    type: 'master-student',
    description: 'Pinturicchio trained alongside Perugino and assisted him on the Sistine Chapel frescoes.'
  },
  {
    id: 'signorelli-michelangelo',
    from: 'signorelli',
    to: 'michelangelo',
    type: 'stylistic',
    description: 'Michelangelo studied Signorelli\'s powerful anatomical nudes in Orvieto.'
  },
  {
    id: 'jacopo-quercia-michelangelo',
    from: 'jacopo-della-quercia',
    to: 'michelangelo',
    type: 'stylistic',
    description: 'Michelangelo admired Jacopo\'s powerful Genesis reliefs at San Petronio in Bologna.'
  },
  {
    id: 'antonello-giorgione',
    from: 'antonello-da-messina',
    to: 'giorgione',
    type: 'stylistic',
    description: 'Antonello\'s oil technique and atmospheric sfumato influenced the Venetian school including Giorgione.'
  },

  // Terza Era influences
  {
    id: 'verrocchio-leonardo',
    from: 'verrocchio',
    to: 'leonardo',
    type: 'master-student',
    description: 'Leonardo apprenticed with Verrocchio, eventually surpassing his master.'
  },
  {
    id: 'leonardo-raphael',
    from: 'leonardo',
    to: 'raphael',
    type: 'stylistic',
    description: 'Raphael studied Leonardo\'s sfumato and compositional innovations in Florence.'
  },
  {
    id: 'leonardo-giorgione',
    from: 'leonardo',
    to: 'giorgione',
    type: 'stylistic',
    description: 'Giorgione absorbed Leonardo\'s atmospheric softness and developed it into the Venetian mode.'
  },
  {
    id: 'michelangelo-raphael',
    from: 'michelangelo',
    to: 'raphael',
    type: 'stylistic',
    description: 'Raphael studied Michelangelo\'s Sistine ceiling and incorporated its monumentality.'
  },
  {
    id: 'giorgione-titian',
    from: 'giorgione',
    to: 'titian',
    type: 'master-student',
    description: 'Titian trained alongside Giorgione and completed some of his unfinished works.'
  },
  {
    id: 'raphael-giulio-romano',
    from: 'raphael',
    to: 'giulio-romano',
    type: 'master-student',
    description: 'Giulio Romano was Raphael\'s chief assistant and completed his unfinished works.'
  },
  {
    id: 'raphael-pontormo',
    from: 'raphael',
    to: 'pontormo',
    type: 'stylistic',
    description: 'Pontormo studied Raphael\'s graceful compositions before developing his Mannerist departures.'
  },
  {
    id: 'michelangelo-pontormo',
    from: 'michelangelo',
    to: 'pontormo',
    type: 'stylistic',
    description: 'Pontormo deeply admired Michelangelo and developed Mannerism partly from his work.'
  },
  {
    id: 'michelangelo-beccafumi',
    from: 'michelangelo',
    to: 'domenico-beccafumi',
    type: 'stylistic',
    description: 'Beccafumi absorbed Michelangelo\'s powerful forms and transformed them into visionary Mannerism.'
  },
  {
    id: 'perugino-beccafumi',
    from: 'perugino',
    to: 'domenico-beccafumi',
    type: 'stylistic',
    description: 'Beccafumi\'s early training was influenced by the Umbrian tradition of Perugino.'
  },
  {
    id: 'michelangelo-rosso',
    from: 'michelangelo',
    to: 'rosso-fiorentino',
    type: 'stylistic',
    description: 'Rosso Fiorentino transformed Michelangelo\'s terribilità into angular, emotionally charged Mannerism.'
  },
  {
    id: 'michelangelo-properzia',
    from: 'michelangelo',
    to: 'properzia-de-rossi',
    type: 'stylistic',
    description: 'Properzia de\' Rossi studied Michelangelo\'s powerful sculptural forms for her marble reliefs.'
  }
];

export function getInfluencesByArtist(artistId: string): Influence[] {
  return influences.filter(i => i.from === artistId || i.to === artistId);
}

export function getInfluencesFrom(artistId: string): Influence[] {
  return influences.filter(i => i.from === artistId);
}

export function getInfluencesTo(artistId: string): Influence[] {
  return influences.filter(i => i.to === artistId);
}

export function getInfluenceNetwork(): { nodes: string[]; edges: Influence[] } {
  const nodes = new Set<string>();
  influences.forEach(i => {
    nodes.add(i.from);
    nodes.add(i.to);
  });
  return {
    nodes: Array.from(nodes),
    edges: influences
  };
}
