import type { Artist, Artwork } from './types';

function createArtwork(
  title: string,
  year: number,
  medium: string,
  location: string,
  imageUrl: string,
  wikiUrl: string,
  vasariQuote: string,
  description?: string
): Artwork {
  return {
    id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title,
    year,
    medium,
    location,
    imageUrl,
    wikiUrl,
    vasariQuote,
    ...(description && { description })
  };
}

export const artists: Artist[] = [
  // ===== PART ONE (Prima Eta) =====
  {
    id: 'cimabue',
    name: 'Cimabue',
    birth: 1240,
    death: 1302,
    period: 'prima',
    discipline: 'painter',
    description: 'Cenni di Pepo, called Cimabue, was a Florentine painter traditionally credited with initiating the break from Byzantine artistic conventions. His more naturalistic approach to religious subjects laid the groundwork for the revolutionary changes that would follow with his pupil Giotto.',
    vasariBio: 'Cimabue of Florence was the first to shed light on the art of painting, which had been languishing in the darkness of ignorance for many centuries.',
    vasariChapter: 'Life of Cimabue',
    works: [
      createArtwork(
        'Maesta of Santa Trinita',
        1290,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/0/0c/Cimabue_018.jpg',
        'https://en.wikipedia.org/wiki/Santa_Trinita_Maest%C3%A0',
        'Cimabue thought to hold the field in painting, and now Giotto has the cry.',
        'This monumental altarpiece shows Cimabue\'s innovative approach to the traditional Madonna Enthroned, with softer modeling and more naturalistic spatial depth than contemporary Byzantine works.'
      ),
      createArtwork(
        'Crucifix at Santa Croce',
        1287,
        'Tempera on panel',
        'Santa Croce, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/9/9c/Crucifix._Cimabue._Santa_Croce_before_1966.jpg',
        'https://en.wikipedia.org/wiki/Crucifix_(Cimabue,_Santa_Croce)',
        'In this cross he showed a new manner of depicting the human form.',
        'Severely damaged in the 1966 Florence flood, this monumental painted cross demonstrates Cimabue\'s departure from Byzantine rigidity toward a more human, suffering Christ.'
      ),
      createArtwork(
        'Madonna and Child Enthroned',
        1280,
        'Tempera on panel',
        'Louvre, Paris',
        'https://upload.wikimedia.org/wikipedia/commons/c/c3/La_Vierge_et_l%27Enfant_en_majest%C3%A9_entour%C3%A9s_de_six_anges_-_Cimabue_-_Mus%C3%A9e_du_Louvre_Peintures_INV_254_%3B_MR_159.jpg',
        'https://en.wikipedia.org/wiki/Maest%C3%A0_(Cimabue,_Louvre)',
        'His Madonnas showed a tenderness unknown before.',
        'This intimate devotional panel shows the Virgin and Child surrounded by angels, displaying Cimabue\'s characteristic blend of Byzantine gold-ground tradition with emerging naturalistic tendencies.'
      )
    ]
  },
  {
    id: 'giotto',
    name: 'Giotto di Bondone',
    birth: 1267,
    death: 1337,
    period: 'prima',
    discipline: 'multi',
    description: 'Giotto di Bondone revolutionized Western art by introducing naturalistic human emotion, three-dimensional space, and dramatic narrative into painting. Regarded as the father of the Renaissance, his innovations at the Arena Chapel in Padua marked a decisive break from medieval artistic conventions.',
    vasariBio: 'Giotto alone, by God\'s favour, rescued and restored the art, even though born among inept artists.',
    vasariChapter: 'Life of Giotto',
    works: [
      createArtwork(
        'Lamentation of Christ',
        1305,
        'Fresco',
        'Scrovegni Chapel, Padua',
        'https://upload.wikimedia.org/wikipedia/commons/3/3a/Giotto_-_Scrovegni_-_-36-_-_Lamentation_%28The_Mourning_of_Christ%29_adj.jpg',
        'https://en.wikipedia.org/wiki/Lamentation_(Giotto)',
        'Giotto alone, by God\'s favour, rescued and restored the art.',
        'Perhaps the most emotionally powerful image of medieval art, this fresco shows the grief of the Virgin and her companions over Christ\'s body with unprecedented psychological intensity and spatial coherence.'
      ),
      createArtwork(
        'St. Francis Preaching to Birds',
        1299,
        'Fresco',
        'Basilica of San Francesco, Assisi',
        'https://upload.wikimedia.org/wikipedia/commons/f/fb/Giotto_di_Bondone_-_Legend_of_St_Francis_-_15._Sermon_to_the_Birds_-_WGA09139.jpg',
        'https://en.wikipedia.org/wiki/Legend_of_St._Francis_(Giotto)',
        'He made so great a change in the art of painting.',
        'Part of the influential St. Francis cycle, this scene demonstrates Giotto\'s ability to convey tender religious narrative in a believable natural setting with expressive figures.'
      ),
      createArtwork(
        'Ognissanti Madonna',
        1310,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/e/e3/Giotto_di_Bondone_090.jpg',
        'https://en.wikipedia.org/wiki/Ognissanti_Madonna_(Giotto)',
        'That which painters today call manner, Giotto first made according to nature.',
        'This monumental altarpiece shows Giotto\'s revolutionary treatment of the Madonna Enthroned, with convincing three-dimensional space and solid, weighty figures that seem to inhabit real space.'
      )
    ]
  },
  {
    id: 'simone-martini',
    name: 'Simone Martini',
    birth: 1284,
    death: 1344,
    period: 'prima',
    discipline: 'painter',
    description: 'Simone Martini was the leading painter of the Sienese school after Duccio, renowned for his elegant courtly style, refined use of line, and luminous colors. His work spread the influence of Sienese painting to the papal court at Avignon.',
    vasariBio: 'Simone was a man of fine genius and very graceful in manner.',
    vasariChapter: 'Life of Simone Martini',
    works: [
      createArtwork(
        'Annunciation',
        1333,
        'Tempera and gold on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/2/23/Simone_Martini_and_Lippo_Memmi_-_The_Annunciation_and_Two_Saints_-_WGA15010.jpg',
        'https://en.wikipedia.org/wiki/Annunciation_(Simone_Martini)',
        'Simone was a man of fine genius and very graceful in manner.',
        'This exquisite altarpiece exemplifies Simone\'s courtly Gothic style, with its sinuous lines, ethereal gold background, and the psychological tension between the recoiling Virgin and the kneeling angel.'
      ),
      createArtwork(
        'Maestà',
        1315,
        'Fresco',
        'Palazzo Pubblico, Siena',
        'https://upload.wikimedia.org/wikipedia/commons/5/53/Simone_Martini_-_Maest%C3%A0_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/Maest%C3%A0_(Simone_Martini)',
        'His Maestà adorned the hall of Siena\'s government.',
        'This monumental fresco of the Virgin in Majesty, surrounded by saints under a Gothic canopy, established Simone\'s reputation and set a new standard for civic painting.'
      ),
      createArtwork(
        'Guidoriccio da Fogliano',
        1328,
        'Fresco',
        'Palazzo Pubblico, Siena',
        'https://upload.wikimedia.org/wikipedia/commons/4/4c/Simone_Martini_017.jpg',
        'https://en.wikipedia.org/wiki/Guidoriccio_da_Fogliano',
        'He painted the condottiero with great majesty.',
        'This iconic equestrian portrait of the Sienese general riding past fortified cities is one of the earliest known secular portrait frescoes and demonstrates Simone\'s mastery of decorative pattern.'
      )
    ]
  },
  {
    id: 'duccio',
    name: 'Duccio di Buoninsegna',
    birth: 1255,
    death: 1319,
    period: 'prima',
    discipline: 'painter',
    description: 'Duccio was the founder of the Sienese school of painting and the greatest Italian painter of the Byzantine tradition. His masterpiece, the Maestà, combined Byzantine splendor with new emotional expressiveness and narrative sophistication.',
    vasariBio: 'Duccio brought honor to Siena through his beautiful manner.',
    vasariChapter: 'Life of Duccio',
    works: [
      createArtwork(
        'Maestà',
        1311,
        'Tempera and gold on panel',
        'Museo dell\'Opera del Duomo, Siena',
        'https://upload.wikimedia.org/wikipedia/commons/f/f0/Duccio_maesta1021.jpg',
        'https://en.wikipedia.org/wiki/Maest%C3%A0_(Duccio)',
        'This altarpiece was carried through Siena in triumph.',
        'Duccio\'s monumental double-sided altarpiece for Siena Cathedral features the Madonna in Majesty on the front and narrative scenes from the life of Christ on the back, representing the culmination of Italo-Byzantine painting.'
      ),
      createArtwork(
        'Rucellai Madonna',
        1285,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/f/f0/Duccio_-_Rucellai_Madonna.jpg',
        'https://en.wikipedia.org/wiki/Rucellai_Madonna',
        'A work of great delicacy and beauty.',
        'Commissioned for Santa Maria Novella in Florence, this large altarpiece demonstrates Duccio\'s refined treatment of drapery and his subtle gradations of color within the Byzantine tradition.'
      )
    ]
  },

  // ===== PART TWO (Seconda Eta) =====
  {
    id: 'jacopo-della-quercia',
    name: 'Jacopo della Quercia',
    birth: 1374,
    death: 1438,
    period: 'seconda',
    discipline: 'sculptor',
    description: 'Jacopo della Quercia was a Sienese sculptor whose powerful, muscular figures anticipated Michelangelo by nearly a century. His reliefs on the portal of San Petronio in Bologna directly influenced the young Michelangelo.',
    vasariBio: 'Jacopo carved figures of great vigor and power.',
    vasariChapter: 'Life of Jacopo della Quercia',
    works: [
      createArtwork(
        'Fonte Gaia',
        1419,
        'Marble',
        'Piazza del Campo, Siena',
        'https://upload.wikimedia.org/wikipedia/commons/8/8d/Jacopo_della_Quercia_-_Fonte_Gaia_-_WGA18573.jpg',
        'https://en.wikipedia.org/wiki/Fonte_Gaia',
        'His fountain adorned the heart of Siena.',
        'The original panels from this public fountain, now largely replaced by copies, display Jacopo\'s characteristic combination of Gothic elegance with muscular classical forms.'
      ),
      createArtwork(
        'San Petronio Portal',
        1438,
        'Marble',
        'San Petronio, Bologna',
        'https://upload.wikimedia.org/wikipedia/commons/f/f7/Bologna_Italy_San_Petronio_from_Asinelli.jpg',
        'https://en.wikipedia.org/wiki/Basilica_of_San_Petronio',
        'His reliefs showed the power of human form.',
        'The relief panels flanking the main portal depict scenes from Genesis with powerful, muscular figures that directly influenced Michelangelo\'s Sistine Chapel ceiling.'
      )
    ]
  },
  {
    id: 'luca-della-robbia',
    name: 'Luca della Robbia',
    birth: 1400,
    death: 1482,
    period: 'seconda',
    discipline: 'sculptor',
    description: 'Luca della Robbia was a Florentine sculptor who invented the technique of tin-glazed terracotta sculpture that became the hallmark of his family workshop. His Cantoria for Florence Cathedral rivals Donatello\'s in expressive power.',
    vasariBio: 'Luca discovered the method of glazing terracotta.',
    vasariChapter: 'Life of Luca della Robbia',
    works: [
      createArtwork(
        'Cantoria',
        1438,
        'Marble',
        'Museo dell\'Opera del Duomo, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/d/d3/Cantoria_of_Luca_della_Robbia_2009.JPG',
        'https://en.wikipedia.org/wiki/Cantoria_(Luca_della_Robbia)',
        'His singing gallery showed children filled with joy.',
        'This marble choir gallery features reliefs of singing, dancing, and music-making children illustrating Psalm 150, carved with remarkable naturalism and joyful energy.'
      ),
      createArtwork(
        'Resurrection',
        1445,
        'Glazed terracotta',
        'Florence Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/c/cb/Luca_della_Robbia%2C_resurrezione%2C_1440.JPG',
        'https://en.wikipedia.org/wiki/Luca_della_Robbia',
        'His glazed terracottas brought color to sculpture.',
        'This lunette above the sacristy door demonstrates Luca\'s revolutionary glazed terracotta technique, with its brilliant white figures against a deep blue background.'
      )
    ]
  },
  {
    id: 'uccello',
    name: 'Paolo Uccello',
    birth: 1397,
    death: 1475,
    period: 'seconda',
    discipline: 'painter',
    description: 'Paolo di Dono, called Uccello, was a Florentine painter obsessed with the mathematical principles of perspective. His decorative panels of the Battle of San Romano combine medieval pageantry with rigorous perspectival construction.',
    vasariBio: 'Paolo spent his time investigating difficult matters of perspective.',
    vasariChapter: 'Life of Paolo Uccello',
    works: [
      createArtwork(
        'Battle of San Romano',
        1438,
        'Tempera on panel',
        'Uffizi / National Gallery / Louvre',
        'https://upload.wikimedia.org/wikipedia/commons/9/98/San_Romano_Battle_%28Paolo_Uccello%2C_London%29_01.jpg',
        'https://en.wikipedia.org/wiki/The_Battle_of_San_Romano',
        'Paolo spent his time investigating difficult matters of perspective.',
        'This panel, one of three depicting the Florentine victory over Siena, shows the dramatic moment of the Sienese leader\'s fall, with broken lances arranged to demonstrate perspective.'
      ),
      createArtwork(
        'Hunt in the Forest',
        1470,
        'Tempera and oil on panel',
        'Ashmolean Museum, Oxford',
        'https://upload.wikimedia.org/wikipedia/commons/3/37/Paolo_Uccello_The_Hunt_in_the_Forest.jpg',
        'https://en.wikipedia.org/wiki/The_Hunt_in_the_Forest',
        'His perspective drew the eye into distant space.',
        'This nocturnal hunting scene uses one-point perspective to draw the eye deep into a dark forest, creating one of the most enchanting and mysterious images of the Quattrocento.'
      ),
      createArtwork(
        'Sir John Hawkwood',
        1436,
        'Fresco',
        'Florence Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/3/3c/Paolo_Uccello_044.jpg',
        'https://en.wikipedia.org/wiki/Equestrian_statue_of_Sir_John_Hawkwood',
        'He made a painting that seemed like a bronze statue.',
        'This monochrome fresco simulates an equestrian monument to the English condottiere, demonstrating Uccello\'s sophisticated understanding of perspective and illusionism.'
      )
    ]
  },
  {
    id: 'ghiberti',
    name: 'Lorenzo Ghiberti',
    birth: 1378,
    death: 1455,
    period: 'seconda',
    discipline: 'sculptor',
    description: 'Lorenzo Ghiberti was a Florentine sculptor whose two sets of bronze doors for the Florence Baptistery occupied most of his career. His second doors, the "Gates of Paradise," perfected the art of pictorial relief sculpture.',
    vasariBio: 'Lorenzo won the competition with such beauty.',
    vasariChapter: 'Life of Lorenzo Ghiberti',
    works: [
      createArtwork(
        'Gates of Paradise',
        1452,
        'Gilded bronze',
        'Florence Baptistery',
        'https://upload.wikimedia.org/wikipedia/commons/5/59/Lorenzo_ghiberti%2C_porta_del_paradiso%2C_1425-52%2C_00.JPG',
        'https://en.wikipedia.org/wiki/Gates_of_Paradise',
        'These doors deserve to be the gates of Paradise.',
        'Michelangelo\'s famous description names these gilded bronze doors featuring ten Old Testament scenes in revolutionary perspective relief, representing the culmination of Ghiberti\'s decades of work.'
      ),
      createArtwork(
        'Sacrifice of Isaac',
        1401,
        'Gilded bronze',
        'Bargello, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/0/0e/Lorenzo_ghiberti_e_aiuti%2C_porta_nord_del_battistero_di_firenze%2C_01.JPG',
        'https://en.wikipedia.org/wiki/Sacrifice_of_Isaac_(Ghiberti)',
        'Lorenzo won the competition with such beauty.',
        'This relief panel won the famous 1401 competition for the Baptistery doors, defeating Brunelleschi with its elegant classical nude and graceful composition.'
      )
    ]
  },
  {
    id: 'masaccio',
    name: 'Masaccio',
    birth: 1401,
    death: 1428,
    period: 'seconda',
    discipline: 'painter',
    description: 'Tommaso di Ser Giovanni, called Masaccio, revolutionized painting with his frescoes in the Brancacci Chapel. In his brief career of about six years, he established the principles of perspective, chiaroscuro, and monumental figure painting that would guide Renaissance art.',
    vasariBio: 'Masaccio showed that all those who worked without imitating nature, labored in vain.',
    vasariChapter: 'Life of Masaccio',
    works: [
      createArtwork(
        'Expulsion from Eden',
        1427,
        'Fresco',
        'Brancacci Chapel, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/3/37/Masaccio-TheExpulsionOfAdamAndEveFromEden-Restoration.jpg',
        'https://en.wikipedia.org/wiki/Expulsion_from_the_Garden_of_Eden_(Masaccio)',
        'Masaccio showed that all those who worked without imitating nature, labored in vain.',
        'This devastating image of Adam and Eve\'s expulsion from Paradise depicts their shame and grief with unprecedented psychological intensity and anatomical naturalism.'
      ),
      createArtwork(
        'The Holy Trinity',
        1427,
        'Fresco',
        'Santa Maria Novella, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/d/d2/Masaccio%2C_trinit%C3%A0.jpg',
        'https://en.wikipedia.org/wiki/Holy_Trinity_(Masaccio)',
        'It seems as if the wall were pierced.',
        'The first painting to use mathematically correct perspective, this fresco creates the illusion of a classical chapel receding into the wall, with figures arranged in a precise spatial hierarchy.'
      ),
      createArtwork(
        'The Tribute Money',
        1427,
        'Fresco',
        'Brancacci Chapel, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/b/b3/The_Tribute_Money_by_Masaccio.jpg',
        'https://en.wikipedia.org/wiki/The_Tribute_Money_(Masaccio)',
        'The figures stand firmly foreshortened with great skill.',
        'This continuous narrative showing three moments from the Gospel story demonstrates Masaccio\'s mastery of atmospheric perspective, chiaroscuro, and monumental figure composition.'
      )
    ]
  },
  {
    id: 'brunelleschi',
    name: 'Filippo Brunelleschi',
    birth: 1377,
    death: 1446,
    period: 'seconda',
    discipline: 'architect',
    description: 'Filippo Brunelleschi was the founding father of Renaissance architecture and the inventor of linear perspective. His dome for Florence Cathedral, built without centering, remains one of the greatest engineering achievements in history.',
    vasariBio: 'Filippo was sent by Heaven to invest architecture with new forms.',
    vasariChapter: 'Life of Filippo Brunelleschi',
    works: [
      createArtwork(
        'Dome of Florence Cathedral',
        1436,
        'Architecture',
        'Florence, Italy',
        'https://upload.wikimedia.org/wikipedia/commons/1/11/Firenze-duomo.jpg',
        'https://en.wikipedia.org/wiki/Dome_of_Florence_Cathedral',
        'Filippo was sent by Heaven to invest architecture with new forms.',
        'Brunelleschi\'s revolutionary double-shell dome, spanning 42 meters without wooden centering, solved a problem that had baffled architects for generations and remains the largest masonry dome ever built.'
      ),
      createArtwork(
        'Ospedale degli Innocenti',
        1427,
        'Architecture',
        'Florence, Italy',
        'https://upload.wikimedia.org/wikipedia/commons/a/a8/Florence%2C_Piazza_SS_Annunziata_with_Ospedale_degli_Innocenti_%281419-39%29_and_part_of_SS_Annunziata_%281601%29.jpg',
        'https://en.wikipedia.org/wiki/Ospedale_degli_Innocenti',
        'He made this portico with such art.',
        'The elegant loggia of this foundling hospital is considered the first building of the Renaissance, with its harmonious classical proportions and graceful Corinthian columns.'
      )
    ]
  },
  {
    id: 'donatello',
    name: 'Donatello',
    birth: 1386,
    death: 1466,
    period: 'seconda',
    discipline: 'sculptor',
    description: 'Donato di Niccolò di Betto Bardi, called Donatello, was the greatest sculptor of the Early Renaissance and one of the most influential artists in Western history. He invented rilievo schiacciato (flattened relief) and created the first free-standing nude and equestrian monument since antiquity.',
    vasariBio: 'Donatello was a man of so much excellence that he may be said to have been the first to illustrate the art of sculpture.',
    vasariChapter: 'Life of Donatello',
    works: [
      createArtwork(
        'David',
        1440,
        'Bronze',
        'Bargello, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/f/f0/Donatello_-_David_-_Floren%C3%A7a.jpg',
        'https://en.wikipedia.org/wiki/David_(Donatello)',
        'This figure is so natural it seems moulded on a living form.',
        'The first free-standing bronze nude since antiquity, this enigmatic figure of the young David with Goliath\'s head at his feet revolutionized Renaissance sculpture.'
      ),
      createArtwork(
        'Gattamelata',
        1453,
        'Bronze',
        'Piazza del Santo, Padua',
        'https://upload.wikimedia.org/wikipedia/commons/e/e2/Statue_of_Gattamelata_by_Donatello_-_Padua_2016.jpg',
        'https://en.wikipedia.org/wiki/Equestrian_statue_of_Gattamelata',
        'This horse appears to be moving.',
        'The first large equestrian monument since antiquity, this bronze statue of the condottiere Erasmo da Narni revived the classical tradition of heroic mounted portraiture.'
      ),
      createArtwork(
        'St. George',
        1416,
        'Marble',
        'Bargello, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/5/5f/St._Georg%2C_Donatello%2C_1416-17%2C_Bargello_Florenz-01.jpg',
        'https://en.wikipedia.org/wiki/St._George_(Donatello)',
        'In the head may be seen the beauty of youth.',
        'Originally made for the armorer\'s guild niche at Orsanmichele, this figure of the youthful warrior saint demonstrates Donatello\'s revolutionary naturalism.'
      )
    ]
  },
  {
    id: 'piero',
    name: 'Piero della Francesca',
    birth: 1415,
    death: 1492,
    period: 'seconda',
    discipline: 'painter',
    description: 'Piero della Francesca was a mathematician-painter whose serene, monumental works combine rigorous geometry with mysterious poetry. His treatise on perspective and his frescoes at Arezzo place him among the greatest intellects of the Renaissance.',
    vasariBio: 'Piero was held to be a great master of geometry.',
    vasariChapter: 'Life of Piero della Francesca',
    works: [
      createArtwork(
        'Flagellation of Christ',
        1455,
        'Oil and tempera on panel',
        'Galleria Nazionale, Urbino',
        'https://upload.wikimedia.org/wikipedia/commons/b/b9/Piero_della_Francesca_042.jpg',
        'https://en.wikipedia.org/wiki/Flagellation_of_Christ_(Piero_della_Francesca)',
        'Piero was held to be a great master of geometry.',
        'This small, enigmatic panel places the biblical scene in a meticulously constructed architectural space, with three mysterious foreground figures whose identity has never been satisfactorily explained.'
      ),
      createArtwork(
        'Legend of the True Cross',
        1466,
        'Fresco cycle',
        'San Francesco, Arezzo',
        'https://upload.wikimedia.org/wikipedia/commons/9/92/Arezzo_Piero_general_04.JPG',
        'https://en.wikipedia.org/wiki/The_History_of_the_True_Cross',
        'He gave to his figures a grandeur never surpassed.',
        'This monumental fresco cycle narrates the history of the wood of the True Cross from Adam to the Emperor Heraclius, featuring Piero\'s characteristic solemn figures and crystalline light.'
      )
    ]
  },
  {
    id: 'fra-angelico',
    name: 'Fra Angelico',
    birth: 1395,
    death: 1455,
    period: 'seconda',
    discipline: 'painter',
    description: 'Guido di Pietro, known as Fra Angelico, was a Dominican friar whose devotional paintings combined the new Renaissance techniques with profound spiritual feeling. His frescoes at San Marco in Florence remain among the most moving religious images ever created.',
    vasariBio: 'He would never retouch his works, believing such was the will of God.',
    vasariChapter: 'Life of Fra Angelico',
    works: [
      createArtwork(
        'The Annunciation',
        1442,
        'Fresco',
        'San Marco, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/5/55/Angelico%2C_annunciazione_del_corridoio_nord%2C_1440-50_ca._01.jpg',
        'https://en.wikipedia.org/wiki/Annunciation_(Fra_Angelico)',
        'He would never retouch his works, believing such was the will of God.',
        'Located at the top of the stairs in San Marco, this luminous fresco greets monks ascending to their cells with an image of perfect serenity and devotion.'
      ),
      createArtwork(
        'Coronation of the Virgin',
        1434,
        'Tempera on panel',
        'Louvre, Paris',
        'https://upload.wikimedia.org/wikipedia/commons/2/21/Le_Couronnement_de_la_Vierge_-_Fra_Angelico_-_Mus%C3%A9e_du_Louvre_Peintures_INV_314_%3B_MR_220.jpg',
        'https://en.wikipedia.org/wiki/Coronation_of_the_Virgin_(Fra_Angelico,_Louvre)',
        'His heavenly scenes glow with divine light.',
        'This radiant altarpiece depicts the crowning of the Virgin in heaven, surrounded by ranks of saints and angels rendered with delicate grace and brilliant color.'
      ),
      createArtwork(
        'San Marco Altarpiece',
        1440,
        'Tempera on panel',
        'San Marco, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/3/32/Fra_Angelico_%E2%80%94_San_Marco_Altarpiece.jpg',
        'https://en.wikipedia.org/wiki/San_Marco_Altarpiece',
        'His Madonna is the image of perfect devotion.',
        'This innovative sacra conversazione shows the Madonna and Child with saints in a unified space, setting the pattern for countless later Renaissance altarpieces.'
      )
    ]
  },
  {
    id: 'leon-battista-alberti',
    name: 'Leon Battista Alberti',
    birth: 1404,
    death: 1472,
    period: 'seconda',
    discipline: 'architect',
    description: 'Leon Battista Alberti was the archetypal Renaissance humanist - architect, theorist, mathematician, and author. His treatises on painting, sculpture, and architecture established the theoretical foundations of Renaissance art, while his buildings pioneered the revival of classical forms.',
    vasariBio: 'Leon Battista was a man of most accomplished talents.',
    vasariChapter: 'Life of Leon Battista Alberti',
    works: [
      createArtwork(
        'Tempio Malatestiano',
        1468,
        'Architecture',
        'Rimini, Italy',
        'https://upload.wikimedia.org/wikipedia/commons/1/11/Tempio_Malatestiano_Rimini.jpg',
        'https://en.wikipedia.org/wiki/Tempio_Malatestiano',
        'He transformed the church with classical forms.',
        'Alberti\'s revolutionary facade for San Francesco in Rimini was the first ecclesiastical building to employ a Roman triumphal arch motif, establishing a model for Renaissance church facades.'
      ),
      createArtwork(
        'Santa Maria Novella Facade',
        1470,
        'Architecture',
        'Florence, Italy',
        'https://upload.wikimedia.org/wikipedia/commons/a/ae/Firenze_-_Florence_-_Piazza_Santa_Maria_Novella_-_Basilica_di_Santa_Maria_Novella_-_Fa%C3%A7ade_1470_by_Leon_Battista_Alberti.jpg',
        'https://en.wikipedia.org/wiki/Santa_Maria_Novella',
        'His facade harmonized the old and new.',
        'Alberti\'s marble facade for Santa Maria Novella brilliantly integrated the existing Gothic elements with Renaissance classical proportions, using geometric ratios and scroll volutes that influenced countless later churches.'
      )
    ]
  },
  {
    id: 'antonello-da-messina',
    name: 'Antonello da Messina',
    birth: 1430,
    death: 1479,
    period: 'seconda',
    discipline: 'painter',
    description: 'Antonello da Messina was a Sicilian painter who introduced Netherlandish oil painting techniques to Italy. His synthesis of Northern precision with Italian monumentality revolutionized Venetian painting and influenced Giovanni Bellini.',
    vasariBio: 'Antonello brought the secret of oil painting to Italy.',
    vasariChapter: 'Life of Antonello da Messina',
    works: [
      createArtwork(
        'Portrait of a Man',
        1475,
        'Oil on panel',
        'National Gallery, London',
        'https://upload.wikimedia.org/wikipedia/commons/e/ed/Antonello_da_Messina_-_Portrait_of_a_Man_-_National_Gallery_London.jpg',
        'https://en.wikipedia.org/wiki/Portrait_of_a_Man_(Antonello_da_Messina,_London)',
        'His portraits seemed to live and breathe.',
        'This penetrating portrait demonstrates Antonello\'s mastery of Flemish oil technique, with its luminous flesh tones, meticulous detail, and psychologically compelling gaze.'
      ),
      createArtwork(
        'San Cassiano Altarpiece',
        1476,
        'Oil on panel',
        'Kunsthistorisches Museum, Vienna',
        'https://upload.wikimedia.org/wikipedia/commons/4/40/Messina.Madona01.jpg',
        'https://en.wikipedia.org/wiki/San_Cassiano_Altarpiece',
        'His altarpiece transformed Venetian painting.',
        'Though now fragmentary, this monumental sacra conversazione revolutionized Venetian altarpiece painting, influencing Giovanni Bellini\'s subsequent works with its unified space and oil technique.'
      )
    ]
  },
  {
    id: 'filippo-lippi',
    name: 'Filippo Lippi',
    birth: 1406,
    death: 1469,
    period: 'seconda',
    discipline: 'painter',
    description: 'Fra Filippo Lippi was a Carmelite friar whose sensuous, humanistic paintings influenced the development of Florentine art. His tender Madonnas and innovative use of landscape backgrounds directly shaped the style of his pupil Botticelli.',
    vasariBio: 'Filippo was amorous and fond of women.',
    vasariChapter: 'Life of Fra Filippo Lippi',
    works: [
      createArtwork(
        'Madonna and Child with Two Angels',
        1465,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/f/f0/Fra_Filippo_Lippi_-_Madonna_with_the_Child_and_two_Angels_-_WGA13307.jpg',
        'https://en.wikipedia.org/wiki/Madonna_and_Child_with_Two_Angels_(Filippo_Lippi)',
        'His Madonnas were of extraordinary beauty.',
        'This intimate devotional image shows the Virgin in profile before a window opening onto a mountainous landscape, with a playful angel looking out at the viewer.'
      ),
      createArtwork(
        'Prato Cathedral Frescoes',
        1464,
        'Fresco',
        'Prato Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/4/46/Fra_Filippo_Lippi_-_Herod%27s_Banquet_-_WGA13286.jpg',
        'https://en.wikipedia.org/wiki/Prato_Cathedral#Frescoes',
        'He painted the lives of saints with great beauty.',
        'The fresco cycle depicting the lives of St. Stephen and St. John the Baptist includes the famous "Feast of Herod" with its elegant dancing Salome.'
      )
    ]
  },
  {
    id: 'andrea-del-castagno',
    name: 'Andrea del Castagno',
    birth: 1421,
    death: 1457,
    period: 'seconda',
    discipline: 'painter',
    description: 'Andrea del Castagno was a Florentine painter known for his powerful, sculptural figures and dramatic compositions. His monumental frescoes and pioneering use of foreshortening influenced later masters including Mantegna.',
    vasariBio: 'Andrea gave to his figures a terrible force.',
    vasariChapter: 'Life of Andrea del Castagno',
    works: [
      createArtwork(
        'Last Supper',
        1447,
        'Fresco',
        'Sant\'Apollonia, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/0/00/Andrea_del_Castagno_001.jpg',
        'https://en.wikipedia.org/wiki/The_Last_Supper_(Andrea_del_Castagno)',
        'His figures had tremendous presence.',
        'Set within a fictive marble chamber, this powerful Last Supper shows Andrea\'s characteristic sculptural figures and dramatic psychological tension, with Judas isolated on the near side of the table.'
      ),
      createArtwork(
        'David with the Head of Goliath',
        1450,
        'Tempera on leather',
        'National Gallery of Art, Washington D.C.',
        'https://upload.wikimedia.org/wikipedia/commons/0/07/Andrea_del_Castagno_-_The_Youthful_David_-_WGA00350.jpg',
        'https://en.wikipedia.org/wiki/David_with_the_Head_of_Goliath_(Castagno)',
        'He painted heroes with great vigor.',
        'This unusual painting on a leather shield depicts the young David in triumphant stride, his sling raised and Goliath\'s severed head at his feet, embodying Florentine civic virtue.'
      )
    ]
  },
  {
    id: 'domenico-veneziano',
    name: 'Domenico Veneziano',
    birth: 1410,
    death: 1461,
    period: 'seconda',
    discipline: 'painter',
    description: 'Domenico Veneziano was a Venetian-born painter who brought a distinctive sensitivity to light and color to Florentine art. His luminous palette and subtle atmospheric effects influenced Piero della Francesca and other masters.',
    vasariBio: 'Domenico brought new methods of coloring to Florence.',
    vasariChapter: 'Life of Domenico Veneziano',
    works: [
      createArtwork(
        'St. Lucy Altarpiece',
        1445,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/9/90/Domenico_Veneziano_002.jpg',
        'https://en.wikipedia.org/wiki/St._Lucy_Altarpiece',
        'His colors had a new luminosity.',
        'This revolutionary sacra conversazione places the Virgin and saints in an outdoor loggia flooded with pale, crystalline light, establishing a model for the unified altarpiece composition.'
      )
    ]
  },
  {
    id: 'ghirlandaio',
    name: 'Domenico Ghirlandaio',
    birth: 1448,
    death: 1494,
    period: 'seconda',
    discipline: 'painter',
    description: 'Domenico Bigordi, called Ghirlandaio, was a prolific Florentine painter known for his fresco cycles that transformed religious narratives into scenes of contemporary Florentine life. His workshop trained the young Michelangelo.',
    vasariBio: 'Domenico had so great a love of work.',
    vasariChapter: 'Life of Domenico Ghirlandaio',
    works: [
      createArtwork(
        'Old Man and Grandson',
        1490,
        'Tempera on panel',
        'Louvre, Paris',
        'https://upload.wikimedia.org/wikipedia/commons/c/c4/Ghirlandaio%2C_Domenico_-_An_Old_Man_and_His_Grandson_-_Louvre_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/An_Old_Man_and_his_Grandson',
        'Domenico had so great a love of work.',
        'This tender double portrait of an elderly man with a distinctive rhinophyma nose gazing lovingly at his grandson is one of the most psychologically compelling portraits of the Quattrocento.'
      ),
      createArtwork(
        'Tornabuoni Chapel',
        1490,
        'Fresco',
        'Santa Maria Novella, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/9/9d/Domenico_Ghirlandaio_und_Werkstatt%2C_Tornabuoni-Kapelle%2C_1486%E2%80%931490%2C_Freskenzyklus%2C_Santa_Maria_Novella%2C_Florenz.jpg',
        'https://en.wikipedia.org/wiki/Tornabuoni_Chapel',
        'His frescoes were filled with Florentine life.',
        'The fresco cycle depicting the lives of the Virgin and St. John the Baptist transforms sacred history into scenes of contemporary Florentine high society, filled with portraits of the Tornabuoni family.'
      ),
      createArtwork(
        'Last Supper',
        1480,
        'Fresco',
        'Ognissanti, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/8/89/Domenico_ghirlandaio%2C_cenacolo_di_ognissanti_01.jpg',
        'https://en.wikipedia.org/wiki/Last_Supper_(Ghirlandaio)',
        'He painted with great diligence and care.',
        'This Last Supper in the refectory of Ognissanti shows Ghirlandaio\'s precise perspective construction and attention to naturalistic detail, with each apostle individualized in expression and gesture.'
      )
    ]
  },
  {
    id: 'botticelli',
    name: 'Sandro Botticelli',
    birth: 1445,
    death: 1510,
    period: 'seconda',
    discipline: 'painter',
    description: 'Alessandro di Mariano Filipepi, called Botticelli, was the foremost painter of the Florentine golden age under Lorenzo de\' Medici. His mythological paintings Birth of Venus and Primavera embody the Neoplatonic ideals of the Medici circle.',
    vasariBio: 'Botticelli painted with the utmost grace, with charming melancholy.',
    vasariChapter: 'Life of Sandro Botticelli',
    works: [
      createArtwork(
        'The Birth of Venus',
        1485,
        'Tempera on canvas',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg',
        'https://en.wikipedia.org/wiki/The_Birth_of_Venus',
        'For Lorenzo he painted a Venus being born.',
        'This iconic image of Venus rising from the sea on a shell, blown by winds toward shore where a nymph waits with a cloak, embodies the Neoplatonic concept of divine beauty made manifest.'
      ),
      createArtwork(
        'Primavera',
        1482,
        'Tempera on panel',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/3/3c/Botticelli-primavera.jpg',
        'https://en.wikipedia.org/wiki/Primavera_(painting)',
        'He painted with the utmost grace, with charming melancholy.',
        'This complex allegory of spring features Venus, the Three Graces, Mercury, and other mythological figures in a flower-strewn garden, embodying Medici Neoplatonic philosophy.'
      )
    ]
  },
  {
    id: 'verrocchio',
    name: 'Andrea del Verrocchio',
    birth: 1435,
    death: 1488,
    period: 'seconda',
    discipline: 'multi',
    description: 'Andrea del Verrocchio was the leading Florentine sculptor of his generation and the master of Leonardo da Vinci. His workshop trained many of the greatest artists of the High Renaissance, and his equestrian monument in Venice set a new standard for the genre.',
    vasariBio: 'Verrocchio was a goldsmith, perspective-painter, sculptor, wood-carver, painter, and musician.',
    vasariChapter: 'Life of Andrea del Verrocchio',
    works: [
      createArtwork(
        'Equestrian Statue of Colleoni',
        1488,
        'Bronze',
        'Venice',
        'https://upload.wikimedia.org/wikipedia/commons/b/b1/Bartolomeo_Colleoni_by_Andrea_del_Verrocchio.jpg',
        'https://en.wikipedia.org/wiki/Equestrian_statue_of_Bartolomeo_Colleoni',
        'The finest equestrian monument in existence.',
        'This dynamic bronze of the condottiere Bartolomeo Colleoni shows horse and rider in powerful motion, surpassing Donatello\'s earlier Gattamelata in dramatic intensity.'
      ),
      createArtwork(
        'Baptism of Christ',
        1475,
        'Oil and tempera',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/2/2d/Verrocchio%2C_Leonardo_da_Vinci_-_Battesimo_di_Cristo_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/Baptism_of_Christ_(Verrocchio_and_Leonardo)',
        'Leonardo painted an angel so much better that Andrea never touched colors again.',
        'This collaborative altarpiece shows the moment of Christ\'s baptism, with the left angel famously painted by the young Leonardo, whose superior technique allegedly caused Verrocchio to give up painting.'
      )
    ]
  },
  {
    id: 'mantegna',
    name: 'Andrea Mantegna',
    birth: 1431,
    death: 1506,
    period: 'seconda',
    discipline: 'painter',
    description: 'Andrea Mantegna was a Northern Italian painter whose mastery of perspective, archaeological accuracy, and dramatic foreshortening made him one of the most influential artists of the Quattrocento. His court paintings at Mantua set new standards for illusionistic decoration.',
    vasariBio: 'Mantegna always maintained that good antique statues were more perfect than anything in Nature.',
    vasariChapter: 'Life of Andrea Mantegna',
    works: [
      createArtwork(
        'Dead Christ',
        1480,
        'Tempera on canvas',
        'Pinacoteca di Brera, Milan',
        'https://upload.wikimedia.org/wikipedia/commons/f/f4/The_dead_Christ_and_three_mourners%2C_by_Andrea_Mantegna.jpg',
        'https://en.wikipedia.org/wiki/Lamentation_of_Christ_(Mantegna)',
        'The foreshortening of the body is a marvel of art.',
        'This revolutionary image shows Christ\'s body from the viewpoint of his feet, creating a dramatically foreshortened view that places the viewer at the deathbed in powerful emotional proximity.'
      ),
      createArtwork(
        'Camera degli Sposi',
        1474,
        'Fresco',
        'Ducal Palace, Mantua',
        'https://upload.wikimedia.org/wikipedia/commons/d/d5/Andrea_Mantegna_-_Camera_picta%2C_la_corte_01.jpg',
        'https://en.wikipedia.org/wiki/Camera_degli_Sposi',
        'The painter\'s skill deceives the eye.',
        'This fully frescoed room creates the illusion of an open loggia through trompe l\'oeil architecture, including a famous oculus ceiling with figures peering down from a painted sky.'
      )
    ]
  },
  {
    id: 'pinturicchio',
    name: 'Pinturicchio',
    birth: 1454,
    death: 1513,
    period: 'seconda',
    discipline: 'painter',
    description: 'Bernardino di Betto, called Pinturicchio ("little painter"), was an Umbrian painter known for his decorative frescoes rich in gold, color, and ornamental detail. His work in the Borgia Apartments and Piccolomini Library showcases his talent for elaborate narrative cycles.',
    vasariBio: 'Pinturicchio filled his works with gold and ornament.',
    vasariChapter: 'Life of Pinturicchio',
    works: [
      createArtwork(
        'Piccolomini Library',
        1502,
        'Fresco',
        'Siena Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/7/7c/Duomo_di_Siena-9635.jpg',
        'https://en.wikipedia.org/wiki/Piccolomini_Library',
        'His frescoes were filled with splendor.',
        'This brilliant cycle depicting the life of Pope Pius II fills the library with luminous color, gold highlights, and elaborate architectural perspectives, representing Pinturicchio\'s mature decorative style.'
      ),
      createArtwork(
        'Borgia Apartments',
        1494,
        'Fresco',
        'Vatican Palace',
        'https://upload.wikimedia.org/wikipedia/commons/e/e9/Borgia_Apartment_002.jpeg',
        'https://en.wikipedia.org/wiki/Borgia_Apartments',
        'He decorated the papal apartments with great richness.',
        'These lavishly decorated rooms for Pope Alexander VI feature religious and mythological scenes enriched with gold, grotesques, and the Borgia heraldic symbols.'
      )
    ]
  },
  {
    id: 'perugino',
    name: 'Pietro Perugino',
    birth: 1446,
    death: 1523,
    period: 'seconda',
    discipline: 'painter',
    description: 'Pietro Vannucci, called Perugino, was the leading painter of the Umbrian school and the teacher of Raphael. His serene, spacious compositions and sweet figure types profoundly influenced his famous pupil.',
    vasariBio: 'Pietro painted this scene with such beauty.',
    vasariChapter: 'Life of Pietro Perugino',
    works: [
      createArtwork(
        'Christ Delivering the Keys',
        1482,
        'Fresco',
        'Sistine Chapel, Vatican',
        'https://upload.wikimedia.org/wikipedia/commons/b/b4/Entrega_de_las_llaves_a_San_Pedro_%28Perugino%29.jpg',
        'https://en.wikipedia.org/wiki/Delivery_of_the_Keys_(Perugino)',
        'Pietro painted this scene with such beauty.',
        'This fresco on the Sistine Chapel wall shows Christ giving the keys to St. Peter before a vast piazza with a domed temple, establishing the compositional template for High Renaissance narrative painting.'
      )
    ]
  },
  {
    id: 'signorelli',
    name: 'Luca Signorelli',
    birth: 1450,
    death: 1523,
    period: 'seconda',
    discipline: 'painter',
    description: 'Luca Signorelli was an Umbrian painter celebrated for his powerful depictions of the human body in action. His apocalyptic frescoes at Orvieto Cathedral directly influenced Michelangelo\'s Last Judgment.',
    vasariBio: 'Signorelli showed the way to represent nudes.',
    vasariChapter: 'Life of Luca Signorelli',
    works: [
      createArtwork(
        'Resurrection of the Flesh',
        1502,
        'Fresco',
        'Orvieto Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/0/0d/Orvieto_-_Duomo_di_Orvieto_-_2023-10-01_01-15-01_001.JPG',
        'https://en.wikipedia.org/wiki/Chapel_of_San_Brizio',
        'Signorelli showed the way to represent nudes.',
        'Part of the Last Judgment cycle at Orvieto, this fresco shows the dead emerging from the earth, their anatomically precise bodies demonstrating Signorelli\'s mastery of the human form.'
      )
    ]
  },

  // ===== PART THREE (Terza Eta) =====
  {
    id: 'leonardo',
    name: 'Leonardo da Vinci',
    birth: 1452,
    death: 1519,
    period: 'terza',
    discipline: 'multi',
    description: 'Leonardo da Vinci was the archetypal Renaissance genius - painter, sculptor, architect, musician, mathematician, engineer, inventor, anatomist, geologist, and botanist. His paintings, though few, revolutionized art through sfumato, psychological depth, and scientific observation.',
    vasariBio: 'The heavens often rain down the richest gifts on human beings naturally, but sometimes with lavish abundance bestow upon a single individual beauty, grace, and ability.',
    vasariChapter: 'Life of Leonardo da Vinci',
    works: [
      createArtwork(
        'Mona Lisa',
        1507,
        'Oil on poplar panel',
        'Louvre, Paris',
        'https://upload.wikimedia.org/wikipedia/commons/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
        'https://en.wikipedia.org/wiki/Mona_Lisa',
        'The eyes had that lustre and watery sheen which is seen in life.',
        'The most famous portrait in the world, this image of a Florentine merchant\'s wife demonstrates Leonardo\'s revolutionary sfumato technique and captures a mysterious, ambiguous expression that has fascinated viewers for five centuries.'
      ),
      createArtwork(
        'The Last Supper',
        1498,
        'Tempera and oil on gesso',
        'Santa Maria delle Grazie, Milan',
        'https://upload.wikimedia.org/wikipedia/commons/4/4b/%C3%9Altima_Cena_-_Da_Vinci_5.jpg',
        'https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo)',
        'It is impossible to express the divinity of this work.',
        'Leonardo\'s revolutionary depiction of the moment when Christ announces his betrayal shows each apostle reacting with distinctive psychological truth, united by the perspectival focus on Christ\'s head.'
      ),
      createArtwork(
        'Virgin of the Rocks',
        1486,
        'Oil on panel',
        'Louvre, Paris',
        'https://upload.wikimedia.org/wikipedia/commons/e/e4/Leonardo_Da_Vinci_-_Vergine_delle_Rocce_%28Louvre%29.jpg',
        'https://en.wikipedia.org/wiki/Virgin_of_the_Rocks',
        'Leonardo showed what art can accomplish.',
        'This mysterious image of the Virgin, the infant Christ, the infant John, and an angel in a rocky grotto demonstrates Leonardo\'s mastery of sfumato and his fascination with geological forms.'
      ),
      createArtwork(
        'Lady with an Ermine',
        1490,
        'Oil on walnut panel',
        'National Museum, Krakow',
        'https://upload.wikimedia.org/wikipedia/commons/f/f9/Lady_with_an_Ermine_-_Leonardo_da_Vinci_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/Lady_with_an_Ermine',
        'It appears to breathe; such life does it possess.',
        'This portrait of Cecilia Gallerani, mistress of Ludovico Sforza, shows Leonardo\'s innovative three-quarter pose and psychological insight, with the ermine symbolizing purity and her lover\'s heraldic emblem.'
      )
    ]
  },
  {
    id: 'giorgione',
    name: 'Giorgione',
    birth: 1477,
    death: 1510,
    period: 'terza',
    discipline: 'painter',
    description: 'Giorgio da Castelfranco, called Giorgione, revolutionized Venetian painting with his poetic, atmospheric style. His enigmatic subjects, mood-saturated landscapes, and soft modeling influenced Titian and created a new genre of pastoral painting.',
    vasariBio: 'Giorgione painted figures according to living nature.',
    vasariChapter: 'Life of Giorgione',
    works: [
      createArtwork(
        'The Tempest',
        1508,
        'Oil on canvas',
        'Gallerie dell\'Accademia, Venice',
        'https://upload.wikimedia.org/wikipedia/commons/8/8a/Giorgione_-_Das_Gewitter.jpg',
        'https://en.wikipedia.org/wiki/The_Tempest_(Giorgione)',
        'Giorgione painted figures according to living nature.',
        'This mysterious painting of a soldier and nursing woman in a landscape before a storm is one of the first works in which the landscape and mood take precedence over narrative content.'
      ),
      createArtwork(
        'Sleeping Venus',
        1510,
        'Oil on canvas',
        'Gemäldegalerie Alte Meister, Dresden',
        'https://upload.wikimedia.org/wikipedia/commons/8/86/Giorgione_-_Sleeping_Venus_-_Google_Art_Project_2.jpg',
        'https://en.wikipedia.org/wiki/Sleeping_Venus_(Giorgione)',
        'His Venus seemed to breathe with life.',
        'This sensuous image of a nude goddess sleeping in an Arcadian landscape established the formula for the reclining female nude that would be repeated by Titian, Velázquez, Manet, and countless others.'
      ),
      createArtwork(
        'Three Philosophers',
        1509,
        'Oil on canvas',
        'Kunsthistorisches Museum, Vienna',
        'https://upload.wikimedia.org/wikipedia/commons/a/a8/Giorgione_-_Three_Philosophers_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/Three_Philosophers',
        'His figures seemed lost in contemplation.',
        'Three figures of different ages contemplate a mysterious cave opening, their identities and the painting\'s meaning debated for centuries - variously interpreted as the three ages of man, the Magi, or representatives of philosophical schools.'
      )
    ]
  },
  {
    id: 'raphael',
    name: 'Raphael',
    birth: 1483,
    death: 1520,
    period: 'terza',
    discipline: 'multi',
    description: 'Raffaello Sanzio, known as Raphael, embodied the High Renaissance ideal of grace and harmony. His Madonnas set standards of beauty still admired today, while his Vatican frescoes established models for historical narrative painting.',
    vasariBio: 'Raphael was endowed by nature with all that modesty and goodness which may occasionally be seen in those who add to the natural sweetness of a gentle disposition the adornment of a gracious affability.',
    vasariChapter: 'Life of Raphael',
    works: [
      createArtwork(
        'School of Athens',
        1511,
        'Fresco',
        'Apostolic Palace, Vatican',
        'https://upload.wikimedia.org/wikipedia/commons/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg',
        'https://en.wikipedia.org/wiki/The_School_of_Athens',
        'In this scene are depicted the wise men of the world.',
        'This monumental fresco gathers the greatest philosophers of antiquity, with Plato and Aristotle at the center, in a magnificent architectural setting that embodies the Renaissance ideal of classical wisdom.'
      ),
      createArtwork(
        'Sistine Madonna',
        1512,
        'Oil on canvas',
        'Gemaldegalerie, Dresden',
        'https://upload.wikimedia.org/wikipedia/commons/e/eb/Raphael_-_Sistine_Madonna.jpg',
        'https://en.wikipedia.org/wiki/Sistine_Madonna',
        'It seems painted by the hand of an angel.',
        'This altarpiece shows the Virgin and Child appearing on clouds between Saints Sixtus and Barbara, with two famous cherubs leaning on the parapet below. The Madonna\'s direct gaze engages the viewer with unprecedented emotional intensity.'
      ),
      createArtwork(
        'Transfiguration',
        1520,
        'Oil on panel',
        'Vatican Pinacoteca',
        'https://upload.wikimedia.org/wikipedia/commons/5/51/Transfiguration_Raphael.jpg',
        'https://en.wikipedia.org/wiki/Transfiguration_(Raphael)',
        'His last and most beautiful work.',
        'Raphael\'s final painting combines two gospel episodes: Christ\'s transfiguration on Mount Tabor above, and the apostles\' failure to heal a possessed boy below. Displayed at his funeral, it marks the end of the High Renaissance.'
      )
    ]
  },
  {
    id: 'properzia-de-rossi',
    name: 'Properzia de\' Rossi',
    birth: 1490,
    death: 1530,
    period: 'terza',
    discipline: 'sculptor',
    description: 'Properzia de\' Rossi was a Bolognese sculptor, one of the few women artists documented in Vasari\'s Lives. Famous for her virtuosic micro-carvings on peach stones, she also created monumental marble reliefs for San Petronio in Bologna.',
    vasariBio: 'Properzia was excellent not only in household matters but in infinite sciences.',
    vasariChapter: 'Life of Properzia de\' Rossi',
    works: [
      createArtwork(
        'Joseph and Potiphar\'s Wife',
        1526,
        'Marble relief',
        'Museo di San Petronio, Bologna',
        'https://upload.wikimedia.org/wikipedia/commons/b/b3/108_le_vite%2C_properzia_de%27_rossi.jpg',
        'https://en.wikipedia.org/wiki/Properzia_de%27_Rossi',
        'She carved with feminine grace and skill.',
        'This marble relief for San Petronio depicts the biblical scene with graceful figures and dramatic tension, reportedly reflecting the sculptor\'s own unrequited love.'
      )
    ]
  },
  {
    id: 'rosso-fiorentino',
    name: 'Rosso Fiorentino',
    birth: 1494,
    death: 1540,
    period: 'terza',
    discipline: 'painter',
    description: 'Giovanni Battista di Jacopo, called Rosso Fiorentino ("Red Florentine"), was a leading Florentine Mannerist who later became a founder of the French Renaissance at Fontainebleau. His emotionally intense works feature angular forms and acidic colors.',
    vasariBio: 'Rosso was bold in design and terrible in his inventions.',
    vasariChapter: 'Life of Rosso Fiorentino',
    works: [
      createArtwork(
        'Descent from the Cross',
        1521,
        'Oil on panel',
        'Pinacoteca Comunale, Volterra',
        'https://upload.wikimedia.org/wikipedia/commons/6/66/Rosso_Fiorentino_002.jpg',
        'https://en.wikipedia.org/wiki/Descent_from_the_Cross_(Rosso_Fiorentino)',
        'His figures were twisted with terrible emotion.',
        'This angular, emotionally charged altarpiece shows contorted figures lowering Christ from the cross against a stark sky, with its harsh lighting and jarring composition epitomizing early Florentine Mannerism.'
      ),
      createArtwork(
        'Gallery of Francis I',
        1535,
        'Fresco and stucco',
        'Château de Fontainebleau',
        'https://upload.wikimedia.org/wikipedia/commons/4/4a/Chateau_de_Fontainebleau%2C_Galerie_Fran%C3%A7ois_premier.jpg',
        'https://en.wikipedia.org/wiki/Gallery_of_Francis_I',
        'He brought Italian art to France.',
        'Rosso\'s elaborate decorative program combining fresco, stucco, and carved wood established the French Renaissance style and influenced European court decoration for generations.'
      )
    ]
  },
  {
    id: 'giulio-romano',
    name: 'Giulio Romano',
    birth: 1499,
    death: 1546,
    period: 'terza',
    discipline: 'multi',
    description: 'Giulio Pippi, known as Giulio Romano, was Raphael\'s chief assistant who became the leading Mannerist architect and painter. His Palazzo del Te in Mantua is a masterpiece of sophisticated visual wit and architectural invention.',
    vasariBio: 'Giulio was the worthiest of Raphael\'s disciples.',
    vasariChapter: 'Life of Giulio Romano',
    works: [
      createArtwork(
        'Palazzo del Te',
        1535,
        'Architecture',
        'Mantua, Italy',
        'https://upload.wikimedia.org/wikipedia/commons/6/61/Ceiling_of_the_Room_of_the_giants_in_Palazzo_Te%2C_Mantua.jpg',
        'https://en.wikipedia.org/wiki/Palazzo_del_Te',
        'He built with great invention.',
        'This pleasure palace for Federico Gonzaga features deliberately disturbing architectural elements and vast frescoed rooms, including the famous Hall of the Giants where the walls and ceiling dissolve into a vision of cosmic destruction.'
      ),
      createArtwork(
        'Fall of the Giants',
        1532,
        'Fresco',
        'Palazzo del Te, Mantua',
        'https://upload.wikimedia.org/wikipedia/commons/6/6d/Palazzo_Te_Mantova_3.jpg',
        'https://en.wikipedia.org/wiki/Sala_dei_Giganti',
        'The room seems to collapse around the viewer.',
        'This immersive room-sized fresco depicts Jupiter hurling thunderbolts at the giants, with the architecture itself appearing to crumble and fall, creating a total environment of chaos and destruction.'
      )
    ]
  },
  {
    id: 'domenico-beccafumi',
    name: 'Domenico Beccafumi',
    birth: 1486,
    death: 1551,
    period: 'terza',
    discipline: 'painter',
    description: 'Domenico Beccafumi was the leading Sienese painter of the sixteenth century and a major figure in Mannerism. His visionary religious paintings feature iridescent colors, dramatic lighting, and elongated forms that anticipate the Baroque.',
    vasariBio: 'Domenico was the most excellent Sienese painter of his time.',
    vasariChapter: 'Life of Domenico Beccafumi',
    works: [
      createArtwork(
        'Fall of the Rebel Angels',
        1528,
        'Oil on panel',
        'Pinacoteca Nazionale, Siena',
        'https://upload.wikimedia.org/wikipedia/commons/2/25/Domenico_Beccafumi_-_Fall_of_the_Rebel_Angels_-_WGA01545.jpg',
        'https://en.wikipedia.org/wiki/Domenico_Beccafumi',
        'His visions were filled with strange light.',
        'This apocalyptic scene of St. Michael casting down the rebellious angels features Beccafumi\'s characteristic iridescent color and visionary intensity.'
      ),
      createArtwork(
        'Siena Cathedral Pavement',
        1544,
        'Marble intarsia',
        'Siena Cathedral',
        'https://upload.wikimedia.org/wikipedia/commons/f/fd/Duomo_di_Siena_%2802296p%29.jpg',
        'https://en.wikipedia.org/wiki/Siena_Cathedral',
        'His pavement designs were works of genius.',
        'Beccafumi designed many of the remarkable marble inlay scenes covering the floor of Siena Cathedral, creating complex chiaroscuro effects in stone.'
      )
    ]
  },
  {
    id: 'pontormo',
    name: 'Pontormo',
    birth: 1494,
    death: 1557,
    period: 'terza',
    discipline: 'painter',
    description: 'Jacopo Carucci, called Pontormo, was the leading Florentine Mannerist painter. His emotionally intense, formally inventive works departed radically from High Renaissance norms, with elongated figures, ambiguous space, and acidic colors.',
    vasariBio: 'Pontormo achieved effects never seen before.',
    vasariChapter: 'Life of Pontormo',
    works: [
      createArtwork(
        'Deposition',
        1528,
        'Oil on panel',
        'Santa Felicita, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/5/58/Jacopo_Pontormo_-_Kreuzabnahme_Christi.jpg',
        'https://en.wikipedia.org/wiki/Deposition_from_the_Cross_(Pontormo)',
        'He achieved effects never seen before.',
        'This revolutionary altarpiece eliminates the cross and any sense of gravity or solid ground, suspending weightless, twisting figures in an ambiguous space of pale, luminous color.'
      ),
      createArtwork(
        'Visitation',
        1529,
        'Oil on panel',
        'Pieve di San Michele, Carmignano',
        'https://upload.wikimedia.org/wikipedia/commons/c/c9/Jacopo_Pontormo_052.jpg',
        'https://en.wikipedia.org/wiki/Visitation_(Pontormo)',
        'His figures move with strange grace.',
        'This intimate scene of the meeting between Mary and Elizabeth shows Pontormo\'s characteristic elongated figures and unusual color harmonies, with four women arranged in an elegant dance-like composition.'
      ),
      createArtwork(
        'Joseph in Egypt',
        1518,
        'Oil on panel',
        'National Gallery, London',
        'https://upload.wikimedia.org/wikipedia/commons/c/c0/Jacopo_Pontormo_-_Joseph_in_Egypt_-_WGA18079.jpg',
        'https://en.wikipedia.org/wiki/Joseph_in_Egypt_(Pontormo)',
        'His compositions were filled with invention.',
        'This complex narrative combines multiple episodes from Joseph\'s story in Egypt within a fantastic architectural setting, demonstrating Pontormo\'s brilliant spatial inventiveness and decorative sophistication.'
      )
    ]
  },
  {
    id: 'michelangelo',
    name: 'Michelangelo Buonarroti',
    birth: 1475,
    death: 1564,
    period: 'terza',
    discipline: 'multi',
    description: 'Michelangelo Buonarroti was the supreme artist of the High Renaissance, equally accomplished as sculptor, painter, architect, and poet. His Sistine Chapel ceiling, his David, and his Pietà established ideals of heroic beauty that dominated Western art for centuries.',
    vasariBio: 'The benign Ruler of Heaven graciously looked down to earth and, perceiving the infinite vanity of all human effort, resolved to send into the world a spirit who should be universally skilled in all the arts.',
    vasariChapter: 'Life of Michelangelo',
    works: [
      createArtwork(
        'David',
        1504,
        'Marble',
        'Galleria dell\'Accademia, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/b/bb/%27David%27_by_Michelangelo_Fir_JBU004.jpg',
        'https://en.wikipedia.org/wiki/David_(Michelangelo)',
        'This work has carried off the palm from all other statues.',
        'Carved from a single block of marble that had defeated earlier sculptors, this colossal nude of the biblical hero captures the moment before his battle with Goliath, embodying the civic ideals of the Florentine Republic.'
      ),
      createArtwork(
        'Creation of Adam',
        1512,
        'Fresco',
        'Sistine Chapel, Vatican',
        'https://upload.wikimedia.org/wikipedia/commons/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg',
        'https://en.wikipedia.org/wiki/The_Creation_of_Adam',
        'A figure of such beauty that it seems newly created.',
        'The most famous image from the Sistine Chapel ceiling shows God extending his finger to animate Adam, their near-touching hands creating one of the most iconic images in all of art.'
      ),
      createArtwork(
        'Pieta',
        1499,
        'Marble',
        'St. Peter\'s Basilica, Vatican',
        'https://upload.wikimedia.org/wikipedia/commons/1/1f/Michelangelo%27s_Pieta_5450_cropncleaned_edit.jpg',
        'https://en.wikipedia.org/wiki/Piet%C3%A0_(Michelangelo)',
        'A miracle that a formless block could be reduced to such perfection.',
        'Completed when Michelangelo was just 24, this virtuosic marble group of the Virgin holding Christ\'s body combines classical beauty with profound religious feeling.'
      ),
      createArtwork(
        'Last Judgment',
        1541,
        'Fresco',
        'Sistine Chapel, Vatican',
        'https://upload.wikimedia.org/wikipedia/commons/1/18/Last_Judgement_%28Michelangelo%29.jpg',
        'https://en.wikipedia.org/wiki/The_Last_Judgment_(Michelangelo)',
        'This work surpasses all that has been done.',
        'Painted on the altar wall of the Sistine Chapel 25 years after the ceiling, this vast fresco of the Second Coming shows over 300 figures in a vision of overwhelming power and terror.'
      ),
      createArtwork(
        'Moses',
        1515,
        'Marble',
        'San Pietro in Vincoli, Rome',
        'https://upload.wikimedia.org/wikipedia/commons/5/59/Michelangelo%27s_Moses_%28Rome%29.jpg',
        'https://en.wikipedia.org/wiki/Moses_(Michelangelo)',
        'No modern work will ever approach it in beauty.',
        'This imposing marble figure of Moses with the tablets of the Law was originally intended for the tomb of Julius II, depicting the prophet as a powerful patriarch with symbolic horns of light.'
      )
    ]
  },
  {
    id: 'titian',
    name: 'Titian',
    birth: 1488,
    death: 1576,
    period: 'terza',
    discipline: 'painter',
    description: 'Tiziano Vecellio, known as Titian, was the greatest colorist of the Venetian Renaissance and one of the most influential painters in Western art. His long career evolved from early sensuous mythologies through powerful portraits to late works of unprecedented painterly freedom.',
    vasariBio: 'Titian was the most celebrated colorist of the Venetian school.',
    vasariChapter: 'Life of Titian',
    works: [
      createArtwork(
        'Venus of Urbino',
        1538,
        'Oil on canvas',
        'Uffizi Gallery, Florence',
        'https://upload.wikimedia.org/wikipedia/commons/b/bb/Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg',
        'https://en.wikipedia.org/wiki/Venus_of_Urbino',
        'The most celebrated colorist of the Venetian school.',
        'This sensuous image of a nude woman in an interior, meeting the viewer\'s gaze directly, transforms Giorgione\'s Sleeping Venus into an image of conscious seduction that would inspire Manet\'s Olympia centuries later.'
      ),
      createArtwork(
        'Assumption of the Virgin',
        1518,
        'Oil on panel',
        'Frari, Venice',
        'https://upload.wikimedia.org/wikipedia/commons/9/9e/Tizian_041.jpg',
        'https://en.wikipedia.org/wiki/Assumption_of_the_Virgin_(Titian)',
        'He raised Venetian painting to new heights.',
        'This enormous altarpiece, with its powerful upward movement as the Virgin rises to heaven on a cloud of angels while the apostles reach up from below, established Titian as the foremost painter in Venice.'
      )
    ]
  }
];

export function getArtistById(id: string): Artist | undefined {
  return artists.find(a => a.id === id);
}

export function getArtistsByPeriod(period: string): Artist[] {
  return artists.filter(a => a.period === period);
}

export function getArtistsByDiscipline(discipline: string): Artist[] {
  return artists.filter(a => a.discipline === discipline);
}

export function searchArtists(query: string): Artist[] {
  const lowerQuery = query.toLowerCase();
  return artists.filter(a => a.name.toLowerCase().includes(lowerQuery));
}
