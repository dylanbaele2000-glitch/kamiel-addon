/* Kamiel's world events: little things that happen now and then, so Kamiel feels alive.
   Every event lasts at most a minute. The list below is also read by the add-on (Studio, Telegram /event),
   so keep one event per line, written exactly like this: id, name, cat.
   cat: 'lama' = the daily visit, 'intern' = only when the house asks for it (doorbell, camera), 'vaak' = a few times a day, 'soms' = a few times a week. */
(function () {
  const LIST = [
    { id: 'lama', name: 'Heidi komt langs (de witte lama)', cat: 'lama' },
    { id: 'wifi', name: 'Wifi wil spelen', cat: 'dier' },
    { id: 'snoet', name: 'Snoet, de kleine tornado', cat: 'dier' },
    { id: 'pippa', name: 'Pippa komt kijken', cat: 'dier' },
    { id: 'pebbels', name: 'Pebbels op ontdekking', cat: 'dier' },
    { id: 'dobby', name: 'Dobby het konijn', cat: 'dier' },
    { id: 'omdraaien', name: 'Verkeerde kant op', cat: 'vaak' },
    { id: 'camera', name: 'De camera volgt niet', cat: 'vaak' },
    { id: 'inspecteren', name: 'Een object inspecteren', cat: 'vaak' },
    { id: 'schrikken', name: 'Heel hard verschieten', cat: 'vaak' },
    { id: 'rondje', name: 'Uit beeld en aan de andere kant terug', cat: 'vaak' },
    { id: 'springen', name: 'Springen', cat: 'vaak' },
    { id: 'vergeten', name: 'Vergeten door te lopen, dan sprinten', cat: 'vaak' },
    { id: 'rondkijken', name: 'Verbaasd rondkijken', cat: 'vaak' },
    { id: 'lucht', name: 'Naar iets in de lucht kijken', cat: 'vaak' },
    { id: 'slapen', name: 'In slaap vallen', cat: 'vaak' },
    { id: 'yoga', name: 'Yoga', cat: 'vaak' },
    { id: 'strekken', name: 'Zich uitstrekken', cat: 'vaak' },
    { id: 'passen', name: 'Hoeden en brillen passen', cat: 'vaak' },
    { id: 'verstoppen', name: 'Verstoppen achter een horizonobject', cat: 'vaak' },
    { id: 'omduwen', name: 'Een horizonobject proberen omduwen', cat: 'vaak' },
    { id: 'duizelig', name: 'Duizelig', cat: 'vaak' },
    { id: 'triest', name: 'Triest', cat: 'vaak' },
    { id: 'blij', name: 'Gelukkig', cat: 'vaak' },
    { id: 'zweten', name: 'Zweten', cat: 'vaak' },
    { id: 'koud', name: 'Het koud hebben', cat: 'vaak' },
    { id: 'grondje', name: 'Een klein object op de grond bekijken', cat: 'vaak' },
    { id: 'zweven', name: 'Zweven', cat: 'vaak' },
    { id: 'reus', name: 'Reuzegroot worden', cat: 'vaak' },
    { id: 'oordeel', name: 'Judgemental naar een foto staren', cat: 'vaak' },
    { id: 'verliefd', name: 'Verliefd naar een foto staren', cat: 'vaak' },
    { id: 'dansen', name: 'Dansen', cat: 'vaak' },
    { id: 'ijsberen', name: 'IJsberen', cat: 'vaak' },
    { id: 'wegrennen', name: 'Verschieten en wegrennen', cat: 'vaak' },
    { id: 'wolk', name: 'Een wolk volgen', cat: 'vaak' },
    { id: 'wolkdier', name: 'Een huisdier zweeft voorbij op een wolk', cat: 'vaak' },
    { id: 'moonwalk-weg', name: 'Moonwalk naar de volgende scene', cat: 'vaak' },
    { id: 'moonwalk', name: 'Moonwalk ter plekke', cat: 'vaak' },
    { id: 'zoom', name: 'De camera zoomt in', cat: 'vaak' },
    { id: 'sniper', name: 'Een laser op Kamiel gericht', cat: 'vaak' },
    { id: 'laser', name: 'Een laser vangen als een kat', cat: 'vaak' },
    { id: 'verveeld', name: 'Verveeld weg, bang terug', cat: 'vaak' },
    { id: 'lens-staren', name: 'Onscherp in de lens staren', cat: 'vaak' },
    { id: 'lens-ruiken', name: 'Aan de lens ruiken', cat: 'vaak' },
    { id: 'lens-likken', name: 'Aan de lens likken', cat: 'vaak' },
    { id: 'lens-breken', name: 'De lens breken', cat: 'vaak' },
    { id: 'vuur', name: 'Vuur spuwen', cat: 'vaak' },
    { id: 'bubbels', name: 'Bubbels blazen', cat: 'vaak' },
    { id: 'scheet', name: 'Een scheetje', cat: 'vaak' },
    { id: 'bevriezen', name: 'Bevriezen', cat: 'vaak' },
    { id: 'zingen', name: 'Iets zingen of roepen', cat: 'vaak' },
    { id: 'rondjes', name: 'Rondjes draaien', cat: 'vaak' },
    { id: 'dronken', name: 'Duizelig naar de volgende scene', cat: 'vaak' },
    { id: 'stip', name: 'Naar de horizon wandelen', cat: 'vaak' },
    { id: 'crash', name: 'De wereld crasht', cat: 'vaak' },
    { id: 'tweeling', name: 'De tweelingbroer', cat: 'soms' },
    { id: 'mol', name: 'Een mol', cat: 'soms' },
    { id: 'raket', name: 'Als een raket naar de zon of maan', cat: 'soms' },
    { id: 'zinkgat', name: 'Een zinkgat', cat: 'soms' },
    { id: 'wolkrit', name: 'Op een wolk naar de volgende scene', cat: 'soms' },
    { id: 'rave', name: 'Een rave', cat: 'soms' },
    { id: 'upsidedown', name: 'De Upside Down', cat: 'soms' },
    { id: 'vuurwerk', name: 'Vuurwerkshow', cat: 'soms' },
    { id: 'schuin', name: 'De wereld gaat schuin', cat: 'soms' },
    { id: 'aardbeving', name: 'Aardbeving', cat: 'soms' },
    { id: 'tornado', name: 'Tornado', cat: 'soms' },
    { id: 'vloedgolf', name: 'Vloedgolf', cat: 'soms' },
    { id: 'muis-pesten', name: 'Een computermuis pest Kamiel', cat: 'soms' },
    { id: 'muis-slepen', name: 'Een computermuis versleept Kamiel', cat: 'soms' },
    { id: 'echte-muis', name: 'Een echte muis', cat: 'soms' },
    { id: 'lucht-valt', name: 'De lucht valt naar beneden', cat: 'soms' },
    { id: 'deurbel', name: 'Er wordt aangebeld', cat: 'intern' },
    { id: 'kijken', name: 'Iemand staat voor de tablet', cat: 'intern' },
    { id: 'begroeten', name: 'Een huisdier komt Kamiel begroeten', cat: 'intern' },
    { id: 'telescoop', name: 'Kamiel kijkt door zijn telescoop (tik op de maan)', cat: 'intern' },
    { id: 'bedtijd', name: 'Kamiels slaapritueel (voor de nachtrust)', cat: 'intern' },
    { id: 'opstaan', name: 'Kamiel staat op (na de nachtrust)', cat: 'intern' },
    { id: 'schilderij', name: 'Een levend schilderij (kerststal, Laatste Avondmaal, oudejaar, De schreeuw, De schepping van Adam)', cat: 'intern' },
    { id: 'belkijk', name: 'Er wordt aangebeld: Kamiel kijkt naar het grote deurbelscherm', cat: 'intern' },
    { id: 'deurblaf', name: 'De voordeur gaat open (niemand thuis): Wifi en Snoet blaffen', cat: 'intern' },
    { id: 'slaapwandel', name: "De voordeur gaat 's nachts open: Kamiel slaapwandelt", cat: 'intern' },
    { id: 'dansfeest', name: 'Dansfeest: iedereen danst op het nummer', cat: 'muziek' },
    { id: 'heidiwraak', name: 'Heidi’s wraak: ze kaapt het scherm', cat: 'verhaal' },
    { id: 'ufo', name: 'Dobby wordt ontvoerd door een ufo', cat: 'verhaal' },
    { id: 'verhuis', name: 'De grote verhuis', cat: 'verhaal' },
    { id: 'ogen', name: 'Ogen in het donker', cat: 'verhaal' },
    { id: 'brengen', name: 'Een huisdier sleept iets de scène in', cat: 'verhaal' },
    { id: 'skydive', name: 'Skydiven, met de parachute op Kamiel', cat: 'verhaal' },
    { id: 'verdwaald', name: 'Een huisdier is de weg kwijt', cat: 'verhaal' },
    { id: 'sprint', name: 'Een wilde achtervolging door de scène', cat: 'verhaal' },
    { id: 'toren', name: 'Een toren van huisdieren', cat: 'verhaal' },
    { id: 'sluipen', name: 'Sluipen achter Kamiel', cat: 'verhaal' },
    { id: 'film-spook', name: 'Film: Het spook (wie zit eronder?)', cat: 'film' },
    { id: 'film-duivel', name: 'Film: Pippa is bezeten (de uitdrijving)', cat: 'film' },
    { id: 'film-wolk', name: 'Film: Dobby op de hoge wolk', cat: 'film' },
    { id: 'film-bal', name: 'Film: De bal van Wifi is weg', cat: 'film' },
    { id: 'film-snoet', name: 'Film: Snoet is verloren gelopen', cat: 'film' },
    { id: 'film-tv', name: 'Film: Pebbels zit in de tv', cat: 'film' },
    { id: 'film-revolutie', name: 'Film: De dictatuur van Heidi en de revolutie', cat: 'film' },
    { id: 'film-dubbel', name: 'Film: De dubbelgangers (horror)', cat: 'film' },
    { id: 'film-magie', name: 'Film: De toverschool', cat: 'film' },
    { id: 'film-ninja', name: 'Film: De ninja-grootmeester', cat: 'film' },
    { id: 'film-ruimte', name: 'Film: Naar de ruimte', cat: 'film' },
    { id: 'film-apocalyps', name: 'Film: Na het einde van de wereld', cat: 'film' },
    { id: 'taart', name: 'Verjaardagstaart', cat: 'feest' },
    { id: 'spook', name: 'Het spook (Halloween)', cat: 'feest' },
    { id: 'slee', name: 'De slee door de lucht (Kerstmis)', cat: 'feest' },
    { id: 'eieren', name: 'Dobby verstopt eieren (Pasen)', cat: 'feest' },
    { id: 'vuurwerkfeest', name: 'Groot vuurwerk (Nieuwjaar)', cat: 'feest' },
    { id: 'valentijn', name: 'Verliefd (Valentijn)', cat: 'feest' },
    { id: 'pepernoten', name: 'Pepernoten (Sinterklaas)', cat: 'feest' },
    { id: 'liefdesfeest', name: 'Een groot hart (jullie dagen, Valentijn)', cat: 'feest' },
    { id: 'kamielfeest', name: 'Kamiels verjaardagsfeest (en Heidi wil de taart)', cat: 'feest' },
    { id: 'lampionstoet', name: 'Lampionnenstoet (Gentse Feesten)', cat: 'feest' },
    { id: 'smoutebollen', name: 'Smoutebollen van de kermis (Gentse Feesten)', cat: 'feest' },
    { id: 'stoet', name: 'Carnavalsstoet met prinses Heidi (Carnaval)', cat: 'feest' },
    { id: 'defile', name: 'Defilé en vliegtuigjes in driekleur (21 juli)', cat: 'feest' },
    { id: 'boekentas', name: 'De eerste schooldag', cat: 'feest' },
    { id: 'sintpaard', name: 'Sinterklaas op zijn paard (Sinterklaas)', cat: 'feest' },
    { id: 'volle-maan', name: 'Volle maan: de huisdieren doen raar', cat: 'maan' },
    { id: 'nachtmerrie', name: 'Een nachtmerrie (ogen in de lucht)', cat: 'maan' },
  ];

  const CATS = { film: 'Films (5 tot 10 minuten)', verhaal: 'Verhaaltjes', feest: 'Op feestdagen', maan: 'Bij volle maan', muziek: 'Op muziek', lama: 'Elke dag', dier: 'Huisdieren', vaak: 'Vaak (een paar keer per dag)', soms: 'Soms (een paar keer per week)' };
  const PETS = ['wifi', 'snoet', 'pippa', 'pebbels', 'dobby'];

  /* ---------- the plan: when today's events happen ---------- */
  // seeded random, so a day's plan stays the same after a reload
  function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    let a = h >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const ymd = (d) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  // any minute of the day can happen; 17:00-19:30 is three times as likely
  function minuteOf(r, evening) {
    if (evening && r() < 300 / 1740) return 1020 + Math.floor(r() * 150);
    return Math.floor(r() * 1440);
  }
  const num = (v, d) => (v === undefined || v === null || v === '') ? d : +v;
  // whose birthday is it today? ("2019-04-12" in the settings: only month and day count)
  function bdayPets(d, cfg) {
    const md = '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), b = (cfg && cfg.pet_birthdays) || {};
    return PETS.filter(p => typeof b[p] === 'string' && b[p].endsWith(md) && !((cfg.off || []).includes(p)));
  }
  // Heidi's day: once a month she takes over the whole screen (a different day every month, the same on every tablet)
  function heidiDay(d, cfg) {
    cfg = cfg || {};
    if (cfg._heidi_force) return true;
    if (cfg.heidi_day === false || (cfg.off || []).includes('lama')) return false;
    const r = seeded('heididag ' + d.getFullYear() + '-' + d.getMonth());
    return d.getDate() === 3 + Math.floor(r() * 24);
  }
  function planFor(d, cfg, fest, boost, fullMoon) {
    // on the day itself everything counts fully; in the days around a feast day about half as much extra
    const out = [], r = seeded('dag ' + ymd(d)), ev = cfg.evening !== false, B = fest ? Math.max(1, fest.day === false ? Math.ceil((boost || 3) / 2) : (boost || 3)) : 1;
    // on a feast day (or a birthday) much more happens, and things of the day itself, mostly during the day and evening
    for (let k = 0; k < Math.round(num(cfg.lama_per_day, 1) * B); k++) out.push({ at: minuteOf(r, ev), cat: 'lama' });
    for (let k = 0; k < Math.round(num(cfg.common_per_day, 3) * B); k++) out.push({ at: minuteOf(r, ev), cat: 'vaak' });
    const pd = cfg.pets_per_day || {};
    // a pet's birthday: all the housemates come by twice as often to celebrate, the birthday one even more
    const bd = bdayPets(d, cfg), PB = bd.length ? 2 : 1;
    for (const p of PETS) for (let k = 0; k < Math.round(num(pd[p], 2) * Math.max(PB, Math.min(B, 2)) + (bd.includes(p) ? 2 : 0)); k++) out.push({ at: bd.length ? 480 + Math.floor(r() * 900) : minuteOf(r, ev), cat: 'dier', id: p });
    if (fest) for (let k = 0; k < (fest.day === false ? 1 : 2 + B); k++) out.push({ at: 480 + Math.floor(r() * 900), cat: 'feest' });
    // the little stories: a few times a week, the same plan all week
    const monS = new Date(d); monS.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const rs = seeded('verhaal ' + ymd(monS)), todayS = (d.getDay() + 6) % 7;
    const dayFest = fest && fest.day !== false;
    for (let k = 0; k < num(cfg.stories_per_week, 3) * (dayFest ? 2 : 1); k++) { const day = Math.floor(rs() * 7), at = 540 + Math.floor(rs() * 780); if (day === todayS || dayFest) out.push({ at: dayFest ? 480 + Math.floor(r() * 900) : at, cat: 'verhaal' }); }
    // the films: 5 to 10 minutes, a few times a week, between 10:00 and 21:00 (more often in the evening)
    const rf = seeded('film ' + ymd(monS));
    for (let k = 0; k < num(cfg.films_per_week, 2); k++) { const day = Math.floor(rf() * 7), at = rf() < .5 ? 1080 + Math.floor(rf() * 180) : 600 + Math.floor(rf() * 480); if (day === todayS) out.push({ at, cat: 'film' }); }
    // "a few times a week": spread over the week, the same plan all week long
    const mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const rw = seeded('week ' + ymd(mon)), today = (d.getDay() + 6) % 7;
    for (let k = 0; k < num(cfg.normal_per_week, 4); k++) { const day = Math.floor(rw() * 7), at = minuteOf(rw, ev); if (day === today) out.push({ at, cat: 'soms' }); }
    // a full-moon night: first the housemates act strange, later in the night a nightmare
    // Heidi's day: her takeover in the morning, and she keeps turning up all day long
    if (heidiDay(d, cfg)) { out.push({ at: 540 + Math.floor(r() * 120), cat: 'verhaal', id: 'heidiwraak' }); for (let k = 0; k < 8; k++) out.push({ at: 480 + Math.floor(r() * 840), cat: 'lama' }); }
    if (fullMoon && cfg.full_moon !== false) { out.push({ at: 1290 + Math.floor(r() * 75), cat: 'maan', id: 'volle-maan' }); out.push({ at: 1375 + Math.floor(r() * 55), cat: 'maan', id: 'nachtmerrie' }); }
    return out.sort((a, b) => a.at - b.at);
  }

  /* ---------- little pixel sprites ---------- */
  const SP = {
    '!': { pal: { K: '#1a1020', Y: '#ffd23f' }, rows: ['KKK', 'KYK', 'KYK', 'KYK', 'KYK', 'KKK', 'KYK', 'KKK'] },
    '?': { pal: { K: '#1a1020', Y: '#7ee0ff' }, rows: ['.KKKKK.', 'KYYYYYK', 'KYKKKYK', 'KKK.KYK', '..KKYYK', '..KYYKK', '..KYK..', '..KKK..', '..KYK..', '..KKK..'] },
    heart: { pal: { K: '#3a0a1a', P: '#ff3d8b', W: '#ffd0e4' }, rows: ['.KK.KK.', 'KPPKPPK', 'KPWPPPK', 'KPPPPPK', '.KPPPK.', '..KPK..', '...K...'] },
    drop: { pal: { K: '#12304a', B: '#7ec8ff', W: '#ffffff' }, rows: ['..K..', '.KBK.', '.KBK.', 'KBBWK', 'KBBBK', '.KKK.'] },
    star: { pal: { K: '#4a3000', Y: '#ffd23f' }, rows: ['...K...', '..KYK..', 'KKKYKKK', 'KYYYYYK', '.KYYYK.', '.KYKYK.', '.K...K.'] },
    note: { pal: { K: '#14102a', W: '#ffffff' }, rows: ['...KKK', '...KWK', '...KWK', '...K.K', '.KKK..', 'KWWK..', 'KWWK..', '.KK...'] },
    snow: { pal: { W: '#ffffff' }, rows: ['..W..', 'W.W.W', '.WWW.', 'WWWWW', '.WWW.', 'W.W.W', '..W..'] },
    spark: { pal: { W: '#ffffff', Y: '#fff3a0' }, rows: ['..W..', '..W..', 'WWYWW', '..W..', '..W..'] },
    angry: { pal: { R: '#e2202b' }, rows: ['RR.RR', 'R...R', '.....', 'R...R', 'RR.RR'] },
    mole: { pal: { K: '#1a1210', D: '#4a3a33', d: '#6a5548', P: '#ff8fa3', W: '#f0d9c0', E: '#000000' },
      rows: ['...KKKKKK...', '..KDDdDDDK..', '.KDDDDDDDDK.', '.KDEDDDDEDK.', '.KDDDDDDDDK.', '.KDDDPPDDDK.', '..KDDPPDDK..', '.WWKDDDDKWW.', 'WWW.KDDK.WWW', '...KDDDDK...'] },
    mouse: { pal: { K: '#222', G: '#8d8d8d', g: '#b0b0b0', P: '#ff9aae', E: '#000' },
      rows: ['......KK...', '.....KPPK..', '..KKKKGGKK.', '.KGGGGGGEGK', 'KGgGGGGGGGP', '.KGGGGGGKK.', '..K.K..K.K.'] },
    cursor: { pal: { K: '#000', W: '#fff' }, rows: ['K...........', 'KK..........', 'KWK.........', 'KWWK........', 'KWWWK.......', 'KWWWWK......', 'KWWWWWK.....',
      'KWWWWWWK....', 'KWWWWWWWK...', 'KWWWWWWWWK..', 'KWWWWWKKKKK.', 'KWWKWWK.....', 'KWK.KWWK....', 'KK..KWWK....', 'K....KWWK...', '.....KWWK...', '......KK....'] },
    hand: { pal: { K: '#000', W: '#fff' }, rows: ['....KK......', '...KWWK.....', '...KWWK.....', '...KWWKKK...', '...KWWKWWKK.', '.KKKWWKWWKWK', 'KWWKWWWWWKWK',
      'KWWWWWWWWWWK', '.KWWWWWWWWWK', '..KWWWWWWWK.', '..KWWWWWWWK.', '...KWWWWWK..', '...KKKKKKK..'] },
    ufo: { pal: { C: '#9fe8ff', c: '#d8f7ff', G: '#9aa3b0', g: '#6c7480', Y: '#ffe14d', K: '#2a2f38' },
      rows: ['.......CCCC.......', '.....CCcCCCCC.....', '....CCcCCCCCCC....', '..KGGGGGGGGGGGGK..', '.GGYGGYGGYGGYGGYG.', 'KGGGGGGGGGGGGGGGGK', '.KggggggggggggggK.', '...KKKKKKKKKKKK...'] },
    rocket: { pal: { R: '#e2343a', W: '#f2f2f2', B: '#4aa3ff', K: '#333' },
      rows: ['...R...', '..RRR..', '..WWW..', '.WWWWW.', '.WBBWW.', '.WBBWW.', '.WWWWW.', '.WWWWW.', '.WWWWW.', 'RWWWWWR', 'RRWWWRR', 'RR.K.RR'] },
    balloon: { pal: { R: '#e2343a', r: '#a8202a', W: '#ffb0b0' },
      rows: ['..RRRRR..', '.RRWRRRR.', 'RRWRRRRRR', 'RRRRRRRRR', 'RRRRRRRRr', '.RRRRRRr.', '..RRRRr..', '...RRr...', '....r....'] },
    cloud: { pal: { W: '#ffffff', w: '#dfe6f2', K: '#9aa6bb' },
      rows: ['......WWWW..........', '....WWWWWWWW..WWW...', '..WWWWWWWWWWWWWWWWW.', '.WWWWWWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWWWWWW', 'wwwwwwwwwwwwwwwwwwww', '.KKKKKKKKKKKKKKKKKK.'] },
    burst: { pal: { Y: '#ffd23f', W: '#ffffff', K: '#3a2400' }, rows: ['K...K...K', '.K.KYK.K.', '..KYWYK..', 'KKYWWWYKK', '..KYWYK..', '.K.KYK.K.', 'K...K...K'] },
    raincloud: { pal: { G: '#7a8494', g: '#5d6573' }, rows: ['...GGG.....', '..GGGGGGG..', '.GGGGGGGGG.', 'GGGGGGGGGGG', 'ggggggggggg'] },
  };
  function spr(g, s, x, y, u, flip) {
    const rows = s.rows, n = rows[0].length;
    for (let r = 0; r < rows.length; r++) for (let c = 0; c < n; c++) {
      const col = s.pal[rows[r][c]]; if (!col) continue;
      const cc = flip ? n - 1 - c : c;
      g.fillStyle = col; g.fillRect(Math.round(x + cc * u), Math.round(y + r * u), Math.ceil(u), Math.ceil(u));
    }
  }
  const sprC = (g, s, cx, cy, u, flip) => spr(g, s, cx - s.rows[0].length * u / 2, cy - s.rows.length * u / 2, u, flip);

  // Sinterklaas on his white horse, in chunky pixels (face 1 = looking right); ph: trotting, eat: head down, wave: the staff raised
  function drawSint(g, x, feet, face, ph, eat, wave) {
    const u = 5, R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(a * u), Math.round(b * u), Math.ceil(w * u), Math.ceil(h * u)); };
    const bob = Math.abs(Math.sin(ph)) * -.8;
    g.save(); g.translate(x, feet); g.scale(face, 1);
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(0, 2, 15 * u, 2.2 * u, 0, 0, 7); g.fill();
    // legs (two pairs, trotting)
    [[-8, 0], [-5, Math.PI], [5, Math.PI], [8, 0]].forEach(([lx, o], i) => { const sw = Math.sin(ph + o) * 1.4, up = Math.max(0, Math.sin(ph + o)) * 1.2;
      R(lx + sw - 1, -12 + bob, 2, 12 - up, i % 3 ? '#f2f2f2' : '#dcdcdc'); R(lx + sw - 1, -1 - up, 2, 1, '#6a6a6a'); });
    g.translate(0, bob * u);
    // tail and body
    R(-12, -20, 2, 3, '#cfcfcf'); R(-13, -18, 2, 5, '#cfcfcf'); R(-13.5, -14, 2, 3, '#bdbdbd');
    R(-10, -21, 20, 9, '#f6f6f6'); R(-10, -13, 20, 1, '#d6d6d6');
    // neck and head (down when he eats)
    g.save(); g.translate(8 * u, -19 * u); g.rotate(eat * 1.05);
    R(-1, -8, 4, 9, '#f6f6f6'); R(-2, -9, 2, 7, '#c9c9c9');
    R(0, -12, 7, 5, '#f6f6f6'); R(5, -10, 3, 3, '#ececec'); R(6.6, -9.4, 1, 1, '#7a6a6a'); R(3.2, -11, 1, 1, '#222'); R(0.5, -13.5, 1.4, 2, '#f6f6f6');
    g.restore();
    // saddle cloth, red with gold
    R(-5, -23, 10, 8, '#c0182c'); R(-5, -16, 10, 1, '#f5c518'); R(-5, -23, 1, 8, '#f5c518'); R(4, -23, 1, 8, '#f5c518');
    // Sinterklaas: red cloak, white alb, beard, mitre, golden staff
    R(-3, -36, 7, 14, '#c0182c'); R(-3, -24, 7, 2, '#ffffff'); R(3, -36, 1, 14, '#f5c518');
    R(-1, -40, 4, 4, '#f2c9a0'); R(-1.5, -37.5, 5, 5, '#f8f8f8'); R(-1.5, -39, 1.2, 1, '#f8f8f8'); R(2.3, -39, 1.2, 1, '#f8f8f8'); R(1.6, -39.6, .9, .9, '#222');
    R(-1.5, -47, 5, 7, '#c0182c'); R(-.5, -49, 3, 2, '#c0182c'); R(.6, -46, .8, 4, '#f5c518'); R(-.4, -44.6, 2.8, .8, '#f5c518'); R(-1.5, -41, 5, 1, '#f5c518');
    const sy = wave ? -6 : 0; R(5, -48 + sy, 1, 28, '#f5c518'); R(5, -50 + sy, 3, 1, '#f5c518'); R(7, -50 + sy, 1, 3, '#f5c518'); R(6, -48 + sy, 1, 1, '#f5c518');
    R(4, -33 + sy * .5, 2, 2, '#f8f8f8');   // his glove on the staff
    g.restore();
  }
  function create(A) {
    const W = A.W, H = A.H, FEET = A.FEET, kam = A.kam, rnd = Math.random;
    const cfg = A.settings || {};
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const lerp = (a, b, p) => a + (b - a) * p;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const ez = (p) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    // smooth random wandering (value noise) for things that float or fly: organic, never a repeating wave
    const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    const nz = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hsh(i) * (1 - u) + hsh(i + 1) * u; };
    const st = { dt: 1 / 60 };
    let cur = null, queue = [], walkEvent = null, plan = [], planDay = '';

    /* ---------- Kamiel and friends ---------- */
    const KO = () => A.kamObj();
    const kp = (fx, fy) => A.llamaPoint(KO(), fx, fy);
    const kface = () => kam.face || A.dir();
    const kx = () => W / 2 + kam.x;   // Kamiel's middle on screen
    const kfeet = () => kam.feet !== null ? kam.feet : FEET - kam.y;
    function actor(o) {
      const a = Object.assign({ cx: 0, feet: FEET, s: 1, face: -1, pose: 'stand', wt: 0, rate: 6, r: 0, sq: 1, sx: 1, head: 0, eyes: '', eyeT: 0,
        mouth: 0, outfit: [], tint: '', alpha: 1, dissolve: 0, layer: 'back', blinkT: 2 + rnd() * 3 }, o);
      cur.actors.push(a); return a;
    }
    const vis = (hh) => hh.x + hh.w > 40 && hh.x < W - 40;
    const hitsOf = (layer, f) => A.hits().filter(hh => hh.layer === layer && vis(hh) && (!f || f(hh)));
    const groundHits = () => hitsOf(2, hh => !hh.it.tv && !hh.it.board && !hh.it.timer && Math.abs(hh.x + hh.w / 2 - W / 2) < 400);
    const photoHits = () => hitsOf(2, hh => hh.it.o.kind === 'kader' && !hh.it.tv && hh.it.photo);
    const skyThings = () => hitsOf(0).map(hh => ({ x: hh.x + hh.w / 2, y: hh.y + hh.h / 2 }))
      .concat(A.clouds().filter(c => c.sx !== undefined && c.sx + c.sw > 60 && c.sx < W - 60).map(c => ({ x: c.sx + c.sw / 2, y: c.sy + c.sh / 2 })))
      .concat(A.sky() ? [A.sky()] : []);

    /* ---------- effects ---------- */
    let clock = 0;
    const rfx = [];   // effects of the residents, when no event is running
    function fx(layer, dur, draw) { const f = cur ? { layer, dur, born: cur.t, draw } : { layer, dur, born: clock, draw, own: true }; (cur ? cur.fx : rfx).push(f); return f; }
    const stop = (f) => { if (!f) return; if (cur) cur.fx = cur.fx.filter(x => x !== f); const k = rfx.indexOf(f); if (k >= 0) rfx.splice(k, 1); };
    const headOf = (who) => who ? (who.pet ? (p => ({ x: p.x, y: p.y - 4 }))(A.petPoint(who, 'head')) : A.llamaPoint(who, 200, -30)) : kp(200, -30);
    const uOf = (who) => who && who.pet ? 3.6 : clamp(5.5 * (who ? who.s : kam.s), 3.5, 9);
    function emote(kind, dur, who) {
      return fx('screen', dur || 2, (g, age) => {
        const p = headOf(who), u = uOf(who), pop = Math.min(1, age * 6), y = p.y - 8 - 12 * pop;
        if (kind === 'zzz') {
          g.save(); g.fillStyle = '#fff'; g.strokeStyle = '#14102a'; g.lineWidth = 3;
          for (let k = 0; k < 3; k++) { const a = (age * .6 + k / 3) % 1, fs = Math.round((14 + 10 * a) * u / 4);
            g.font = fs + 'px VT323, monospace'; g.globalAlpha = 1 - a; g.strokeText('Z', p.x + 20 * a * u / 4 + k * 4, y - 50 * a * u / 4); g.fillText('Z', p.x + 20 * a * u / 4 + k * 4, y - 50 * a * u / 4); }
          g.restore(); return;
        }
        if (kind === 'stars') { for (let k = 0; k < 5; k++) { const a = age * 4 + k * 1.2566; sprC(g, SP.star, p.x + Math.cos(a) * 34 * u / 4, p.y + 26 + Math.sin(a) * 9 * u / 4, u * .7); } return; }
        if (kind === 'dots') { const n = Math.min(3, Math.floor(age * 2.5) + 1); g.fillStyle = '#fff'; for (let k = 0; k < n; k++) g.fillRect(p.x - 3 * u + k * 3 * u, y, u * 1.6, u * 1.6); return; }
        if (kind === 'sweat') { for (let k = 0; k < 3; k++) { const a = (age * 1.3 + k / 3) % 1; sprC(g, SP.drop, p.x + (k - 1) * 22 * u / 4 + (k - 1) * 30 * a, p.y + 20 - 26 * Math.sin(a * Math.PI) + 30 * a, u * .7); } return; }
        if (kind === 'notes' || kind === 'hearts' || kind === 'sparks' || kind === 'snow') {
          const s = SP[{ notes: 'note', hearts: 'heart', sparks: 'spark', snow: 'snow' }[kind]];
          for (let k = 0; k < 3; k++) { const a = (age * .7 + k / 3) % 1; g.globalAlpha = 1 - a * a;
            sprC(g, s, p.x + (k - 1) * 30 + Math.sin(age * 3 + k) * 10, p.y - 60 * a * u / 4, u * .8); }
          g.globalAlpha = 1; return;
        }
        if (kind === 'tears') { const e = who ? A.llamaPoint(who, 225, 300) : kp(225, 300);
          for (let k = 0; k < 2; k++) { const a = (age * 1.4 + k / 2) % 1; sprC(g, SP.drop, e.x + (k ? 6 : -4), e.y + 70 * a * u / 4, u * .55); } return; }
        if (kind === 'sniff') { const n = kp(10, 340), f = kface(); g.fillStyle = 'rgba(255,255,255,.85)';
          for (let k = 0; k < 3; k++) { const a = (age * 3 + k / 3) % 1; g.fillRect(n.x + f * (10 + 30 * a), n.y - 12 + k * 10, 10 * (1 - a) + 3, 3); } return; }
        if (kind === 'stink') { const b = kp(770, 650); g.strokeStyle = 'rgba(150,210,70,.9)'; g.lineWidth = 3;
          for (let k = 0; k < 3; k++) { g.beginPath(); for (let j = 0; j < 8; j++) { const y = b.y - j * 6 - age * 20, x = b.x + (k - 1) * 12 + Math.sin(j * 1.3 + age * 6 + k) * 4; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } return; }
        if (kind === '!?') { sprC(g, SP['!'], p.x - 4 * u, y, u); sprC(g, SP['?'], p.x + 5 * u, y, u); return; }
        if (SP[kind]) sprC(g, SP[kind], p.x, y, u);
      });
    }
    // particles: a simple list that moves and fades by itself
    function particles(layer, opts) {
      const ps = [];
      const f = fx(layer, opts.dur || 0, (g) => {
        const dt = st.dt;
        if (opts.emit && (!opts.until || cur.t < opts.until)) opts.emit(ps, dt);
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i]; p.age += dt;
          if (p.age > p.life) { ps.splice(i, 1); continue; }
          p.vy += (p.grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          opts.draw(g, p, p.age / p.life);
        }
      });
      f.ps = ps; return f;
    }
    const P = (o) => Object.assign({ x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 1, grav: 0 }, o);

    /* ---------- more of Heidi's pranks ---------- */
    // a big pixel word that pops up and fades ("BOE!", "TOET TOET!")
    function shout(text, x, y, dur, col) { return fx('screen', dur || 1.4, (g, age) => { const k = age / (dur || 1.4), sc = 1 + .25 * Math.sin(Math.min(1, k * 4) * Math.PI);
      g.save(); g.globalAlpha = k > .7 ? (1 - k) / .3 : 1; g.translate(x, y); g.scale(sc, sc); g.font = 'bold 44px VT323, monospace'; g.textAlign = 'center';
      g.lineWidth = 6; g.strokeStyle = '#14102a'; g.strokeText(text, 0, 0); g.fillStyle = col || '#ffd23f'; g.fillText(text, 0, 0); g.restore(); }); }
    const TRASH = [
      (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f5d33b'; g.fillRect(-10, -3, 20, 6); g.fillRect(-12, -8, 5, 8); g.fillRect(7, -8, 5, 8); g.fillStyle = '#7a5a1a'; g.fillRect(-2, -5, 4, 3); g.restore(); },   // banana peel
      (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#b8c0c8'; g.fillRect(-6, -10, 12, 20); g.fillStyle = '#e2202b'; g.fillRect(-6, -4, 12, 7); g.restore(); },   // a can
      (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f2efe6'; g.fillRect(-14, -1, 28, 3); for (let k = -9; k <= 9; k += 5) g.fillRect(k, -6, 2, 12); g.beginPath(); g.moveTo(14, 0); g.lineTo(20, -6); g.lineTo(20, 6); g.fill(); g.restore(); },   // fish bone
      (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#6b4226'; g.fillRect(-12, -4, 24, 9); g.fillRect(-12, -12, 10, 10); g.fillStyle = '#3a2414'; g.fillRect(-12, 3, 24, 3); g.restore(); },   // an old boot
      (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f4ecd4'; g.fillRect(-5, -9, 10, 18); g.fillStyle = '#d6332b'; g.fillRect(-6, -9, 12, 4); g.fillRect(-6, 5, 12, 4); g.fillStyle = '#5a3a1a'; g.fillRect(-1, -13, 2, 4); g.restore(); },   // apple core
    ];
    const HEIDI2 = {
      // she floats over in a hot-air balloon and throws rubbish at him
      ballon: function* (h, side, H) {
        const B = { x: W / 2 + side * (W / 2 + 140), y: 95 }, ground = [];
        h.layer = 'front'; h.s = .38; h.eyes = 'vies'; h.face = -side;
        const sync = () => { h.cx = B.x + Math.sin(cur.t * 1.3) * 3; h.feet = B.y + 168 + Math.sin(cur.t * 1.7) * 3; };
        // the basket's front edge goes over her legs (effects are drawn after the actors of their layer)
        const rim = fx('front', 0, (g) => { const x = B.x + Math.sin(cur.t * 1.3) * 3, y = B.y + Math.sin(cur.t * 1.7) * 3;
          g.fillStyle = '#9a6a35'; g.fillRect(x - 30, y + 150, 60, 34); g.fillStyle = '#7a4f24'; for (let k = 0; k < 4; k++) g.fillRect(x - 30, y + 155 + k * 8, 60, 2); g.fillStyle = '#5a3a1a'; g.fillRect(x - 32, y + 148, 64, 4); });
        const balloon = fx('back', 0, (g) => { const x = B.x + Math.sin(cur.t * 1.3) * 3, y = B.y + Math.sin(cur.t * 1.7) * 3;
          const cols = ['#ff5aa5', '#fff4f8', '#ff5aa5', '#fff4f8', '#ff5aa5'];
          for (let i = 0; i < 5; i++) { g.fillStyle = cols[i]; g.beginPath(); g.ellipse(x, y, 62 - i * 12.4, 70, 0, 0, 7); g.fill(); }
          g.font = 'bold 34px VT323, monospace'; g.textAlign = 'center'; g.fillStyle = '#c4135f'; g.fillText('H', x, y + 10);
          g.strokeStyle = '#5a3a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 44, y + 52); g.lineTo(x - 28, y + 150); g.moveTo(x + 44, y + 52); g.lineTo(x + 28, y + 150); g.stroke();
          g.fillStyle = '#7a4f24'; g.fillRect(x - 30, y + 146, 60, 38);
          if (Math.sin(cur.t * 9) > .6) { g.fillStyle = 'rgba(255,170,60,.9)'; g.fillRect(x - 5, y + 78, 10, 14); } });
        const rest = fx('back', 0, (g) => { for (const r of ground) TRASH[r.k](g, r.x, r.y, r.r); });
        kam.face = side; yield* tween(4.5, p => { B.x = lerp(W / 2 + side * (W / 2 + 140), kx() + side * 90, ez(p)); sync(); });
        kam.eyes = 'groot'; kam.head = -.2; emote('?', 1.6); h.eyes = 'blij'; yield* tween(1.5, () => sync());
        // throw: one by one; he dodges the first ones, the third hits him on the head, the last is a banana peel
        for (let n = 0; n < 5; n++) {
          const k = n === 4 ? 0 : 1 + Math.floor(rnd() * 4), x0 = B.x, y0 = B.y + 150, hit = n === 2;
          const tgt = hit ? kp(300, 60) : { x: kx() + (rnd() < .5 ? -1 : 1) * (60 + rnd() * 90), y: FEET - 4 };
          if (n === 4) { tgt.x = kx() - side * 40; tgt.y = FEET - 2; }
          h.mouth = .6; const sp = { p: 0, r: 0 };
          const fly = fx('front', 0, (g) => { const x = lerp(x0, tgt.x, sp.p), y = lerp(y0, tgt.y, sp.p) - Math.sin(sp.p * Math.PI) * 40; TRASH[k](g, x, y, sp.r); });
          if (n < 2) { const dx = (n % 2 ? 1 : -1) * 60; yield* par(tween(.8, p => { sp.p = p; sp.r = p * 6; sync(); }), walkTo(clamp(kam.x + dx, -W / 2 + 90, W / 2 - 90), 160, 6)); }
          else yield* tween(.8, p => { sp.p = p; sp.r = p * 6; sync(); });
          stop(fly); h.mouth = 0;
          if (hit) { emote('angry', 1.6); kam.eyes = 'dicht'; yield* shiver(.5, 5); kam.eyes = 'boos'; ground.push({ k, x: kx() + 30, y: FEET - 4, r: 1.2 }); }
          else ground.push({ k, x: tgt.x, y: tgt.y, r: rnd() * 3 });
          if (n === 2) { h.eyes = 'blij'; emote('sparks', 1.4, h); }
          yield* tween(.9 + rnd() * .6, () => sync());
        }
        // he steps on the banana peel...
        kam.face = -side; yield* walkTo(kam.x - side * 40, 50);
        kam.eyes = 'groot'; yield* tween(.35, p => { kam.r = -side * .55 * p; kam.y = Math.sin(p * Math.PI) * 30; }); kam.y = 0;
        emote('sweat', 2); yield* shiver(.5, 4); yield* tween(.6, p => { kam.r = -side * .55 * (1 - p); });
        h.eyes = 'blij'; emote('dots', 1.6, h); yield* tween(1.6, () => sync());
        kam.eyes = 'boos'; kam.face = side; emote('angry', 2); yield* tween(1, () => sync());
        yield* tween(4.5, p => { B.x = lerp(kx() + side * 90, W / 2 - side * (W / 2 + 160), ez(p)); B.y = 70 - p * 30; sync(); });
        stop(balloon); stop(rim); h.alpha = 0;
        kam.eyes = 'triest'; yield* wait(1.5);
        yield* tween(2.5, p => { for (const r of ground) r.y = FEET - 4 + p * 0; }); kam.eyes = ''; stop(rest);
      },
      // she comes racing in with a truck; he escapes just in time with a huge jump
      truck: function* (h, side, H) {
        const T0 = { x: W / 2 + side * (W / 2 + 260), on: true };
        h.layer = 'front'; h.s = .42; h.face = -side; h.eyes = 'blij';
        const sync = () => { h.cx = T0.x + side * 40; h.feet = FEET - 118; };
        const truck = fx('front', 0, (g) => { if (!T0.on) return; const x = T0.x, y = FEET, f = -side;   // f: the way it drives
          g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - 150, y - 4, 300, 8);
          g.fillStyle = '#f4f1ea'; g.fillRect(x - 150 + (f > 0 ? 0 : 90), y - 120, 210, 96);   // the box
          g.fillStyle = '#ff5aa5'; g.font = 'bold 22px VT323, monospace'; g.textAlign = 'center'; g.fillText('HEIDI TRANSPORT', x - 45 + (f > 0 ? 0 : 90), y - 70); g.fillText('♥ altijd voorrang ♥', x - 45 + (f > 0 ? 0 : 90), y - 48);
          const cx0 = f > 0 ? x + 60 : x - 150; g.fillStyle = '#d6332b'; g.fillRect(cx0, y - 96, 90, 72); g.fillStyle = '#a92420'; g.fillRect(cx0, y - 34, 90, 10);
          g.fillStyle = '#9ad1ff'; g.fillRect(cx0 + (f > 0 ? 44 : 10), y - 86, 36, 26);
          g.fillStyle = '#ffd23f'; g.fillRect(f > 0 ? x + 146 : x - 152, y - 46, 6, 10);
          for (const wx0 of [x - 110, x - 70, x + 90]) { g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(wx0, y - 18, 17, 0, 7); g.fill(); g.fillStyle = '#9a9a9a'; const a = cur.t * 20 * f; g.fillRect(wx0 - 3 + Math.cos(a) * 7, y - 21 + Math.sin(a) * 7, 6, 6); } });
        const dust = particles('front', { emit: (ps) => { if (T0.on && rnd() < .7) ps.push(P({ x: T0.x + side * 150, y: FEET - 6, vx: side * 60 + (rnd() - .5) * 40, vy: -20 - rnd() * 30, life: .9 })); },
          draw: (g, q, k) => { g.fillStyle = `rgba(200,190,170,${.5 * (1 - k)})`; const z = 6 + 16 * k; g.fillRect(q.x - z / 2, q.y - z / 2, z, z); } });
        sync(); kam.face = side;
        shout('TOET TOET!', W / 2 + side * (W / 2 - 120), 120, 1.6, '#ff5aa5'); yield* wait(.9);
        kam.eyes = 'groot'; emote('!', 1.4); kam.head = -.1; yield* wait(.6);
        // she comes fast; he jumps at the very last moment
        const x0 = T0.x, xEnd = W / 2 - side * (W / 2 + 280), dist = Math.abs(xEnd - x0), v = 760;
        let jumped = false;
        yield* tween(dist / v, p => { T0.x = lerp(x0, xEnd, p); sync();
          if (!jumped && Math.abs(T0.x - kx()) < 230) { jumped = true; kam.eyes = 'dicht'; } 
          if (jumped) { const k = clamp((Math.abs(xEnd - x0) * p - Math.abs(kx() - x0) + 230) / 460, 0, 1); kam.y = Math.sin(k * Math.PI) * 170; kam.sq = 1 + .1 * Math.sin(k * Math.PI); } });
        kam.y = 0; kam.sq = 1; T0.on = false; stop(truck); stop(dust); h.alpha = 0;
        kam.eyes = 'groot'; emote('sweat', 3); yield* shiver(1, 5); kam.face = -side; yield* wait(1.2);
        emote('angry', 2); kam.eyes = 'boos'; yield* wait(2); kam.eyes = ''; kam.head = 0;
      },
      // she tries to push him out of the picture
      duwen: function* (h, side, H) {
        yield* actorTo(h, kx() + side * 200, 75); h.face = -side; h.eyes = 'boos'; emote('angry', 1.4, h); kam.face = side; kam.eyes = 'groot'; yield* wait(1);
        yield* actorTo(h, kx() + side * 105, 90); h.head = .2;
        // shove, shove... he slides towards the edge with his hooves dug in
        const edge = -side * (W / 2 - 40);
        for (let k = 0; k < 4; k++) {
          const x0 = kam.x, x1 = lerp(x0, edge, k < 3 ? .3 : .9);
          h.sq = .95; kam.eyes = 'boos';
          yield* tween(k < 3 ? 1.1 : 1.6, p => { kam.x = x0 + (x1 - x0) * ez(p); h.cx = kx() + side * 105; kam.sq = 1 - .05 * Math.sin(p * Math.PI); });
          h.sq = 1; emote(k < 2 ? 'sweat' : 'angry', 1.2); yield* shiver(.4, 3); yield* wait(.4);
        }
        // gone: she takes his place in the middle, very pleased with herself
        yield* tween(.8, p => { kam.x = lerp(kam.x, -side * (W / 2 + 120), p); }); h.head = 0;
        yield* actorTo(h, W / 2, 50); h.face = -1; h.eyes = 'blij'; emote('sparks', 2, h); yield* H.smug(3);
        // and back he comes
        kam.face = side; kam.eyes = 'boos'; yield* walkTo(-side * (W / 2 - 160), 70); emote('angry', 2); yield* wait(1);
        h.eyes = 'vies'; h.face = side; emote('dots', 1.4, h); yield* actorTo(h, W / 2 + side * (W / 2 + 150), 80);
        yield* walkTo(0, 60); kam.eyes = ''; emote('dots', 1.6); yield* wait(1.5);
      },
      // she hides and jumps out to make him jump
      verstop: function* (h, side, H) {
        const gh = groundHits().filter(g => g.w > 50 && g.h > 70 && Math.abs(g.x + g.w / 2 - kx()) < W / 2 - 80);
        const tg = gh.length ? gh.sort((a, b) => Math.abs(a.x + a.w / 2 - kx()) - Math.abs(b.x + b.w / 2 - kx()))[0] : null;
        const hx = tg ? tg.x + tg.w / 2 : W / 2 + side * (W / 2 + 60);   // behind something, or just outside the picture
        h.alpha = 0; h.cx = hx; h.face = hx > kx() ? -1 : 1; h.eyes = 'blij';
        yield* wait(1.2);
        // Kamiel strolls that way, suspecting nothing
        kam.face = hx > kx() ? 1 : -1; yield* walkTo(clamp(hx - W / 2 - kam.face * (tg ? tg.w / 2 + 70 : 150), -W / 2 + 90, W / 2 - 90), 40);
        kam.head = .1; emote('dots', 1.6); yield* wait(2.2); kam.head = 0;
        // BOE!
        h.alpha = 1; if (!tg) h.cx = W / 2 + side * (W / 2 - 110); h.layer = 'front';
        yield* par(tween(.3, p => { h.feet = FEET - Math.sin(p * Math.PI) * 40; }), (function* () { shout('BOE!', h.cx, FEET - 250, 1.4); yield* wait(.1); })());
        h.feet = FEET; kam.eyes = 'groot'; emote('!', 1.4); yield* hop(90, .5);
        kam.face = -kam.face; yield* walkTo(clamp(kam.x + kam.face * 140, -W / 2 + 90, W / 2 - 90), 200, 14); yield* shiver(1, 5); emote('sweat', 2.5);
        h.eyes = 'blij'; emote('dots', 2, h); yield* H.smug(2.5);
        kam.face = h.cx > kx() ? 1 : -1; kam.eyes = 'boos'; emote('angry', 2); yield* wait(1.5);
        yield* H.leave(false); kam.eyes = ''; yield* walkTo(0, 50);
      },
      // she sprays her name on something
      graffiti: function* (h, side, H) {
        const gh = groundHits().filter(g => g.w > 70 && g.h > 50 && g.x + g.w / 2 > 170 && g.x + g.w / 2 < W - 170 && Math.abs(g.x + g.w / 2 - kx()) > 120);
        const tg = gh.length ? gh.sort((a, b) => Math.abs(a.x + a.w / 2 - W / 2) - Math.abs(b.x + b.w / 2 - W / 2))[0] : { x: kx() + side * 200 - 110, y: FEET - 60, w: 220, h: 50, ground: true };
        const tx = tg.x + tg.w / 2, txt = pick(['HEIDI ♥', 'HEIDI WAS HIER', 'HEIDI = TOP', 'HEIDI 4EVER']), ink = { a: 0, n: 0 };
        yield* actorTo(h, tx + side * (tg.w / 2 + 40), 45); h.face = -side;
        const tag = fx('back', 0, (g) => { if (ink.a <= 0) return; g.save(); g.globalAlpha = ink.a; g.translate(tx, tg.y + tg.h * .45); g.rotate(-.08);
          g.font = `bold ${Math.max(26, Math.min(48, tg.w / txt.length * 2))}px VT323, monospace`; g.textAlign = 'center'; g.fillStyle = '#ff3d9a';
          g.fillText(txt.slice(0, ink.n), 0, 0); g.restore(); });
        const spray = particles('front', { emit: (ps) => { if (ink.n < txt.length && rnd() < .8) ps.push(P({ x: h.cx - side * 30, y: tg.y + tg.h * .4, vx: -side * (60 + rnd() * 60), vy: (rnd() - .5) * 30, life: .5 })); },
          draw: (g, q, k) => { g.fillStyle = `rgba(255,61,154,${.7 * (1 - k)})`; g.fillRect(q.x, q.y, 3, 3); } });
        ink.a = 1; h.head = .1;
        for (let i = 0; i <= txt.length; i++) { ink.n = i; yield* wait(.18); }
        stop(spray); h.head = 0; h.eyes = 'blij'; emote('sparks', 2, h); yield* H.smug(2.5);
        kam.face = tx > kx() ? 1 : -1; kam.eyes = 'groot'; emote('!?', 2); yield* wait(1.5);
        yield* H.leave(false);
        // he cleans it up, sighing
        yield* walkTo(clamp(tx - W / 2 - kam.face * (tg.w / 2 + 50), -W / 2 + 90, W / 2 - 90), 50); kam.eyes = 'triest';
        const foam = particles('front', { emit: (ps) => { if (rnd() < .4) ps.push(P({ x: tx + (rnd() - .5) * tg.w * .6, y: tg.y + tg.h * .45 + (rnd() - .5) * 20, vy: -15, life: 1.2 })); },
          draw: (g, q, k) => { g.fillStyle = `rgba(255,255,255,${.8 * (1 - k)})`; g.fillRect(q.x, q.y, 5, 5); } });
        yield* tween(4, p => { ink.a = 1 - p; kam.head = .1 + Math.sin(p * 30) * .04; }); stop(foam); stop(tag);
        kam.head = 0; kam.eyes = 'blij'; emote('sparks', 1.6); yield* wait(1.5); kam.eyes = ''; yield* walkTo(0, 50);
      },
      // a bucket of water over his head
      emmer: function* (h, side, H) {
        const bx = kx(), top = kp(300, -40).y - 46, bk = { y: -60, tip: 0, rope: 0 };
        yield* actorTo(h, W / 2 + side * (W / 2 - 70), 45); h.face = -side; h.eyes = 'blij';
        const bucket = fx('front', 0, (g) => { const y = bk.y; g.strokeStyle = '#7a5a2b'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, 0); g.lineTo(bx, y - 22); g.moveTo(bx, y - 22); g.lineTo(h.cx - side * 20, FEET - 150 + bk.rope); g.stroke();
          g.save(); g.translate(bx, y); g.rotate(bk.tip * side * 2); g.scale(1.6, 1.6); g.fillStyle = '#8a9099'; g.fillRect(-18, -20, 36, 32); g.fillStyle = '#6d727c'; g.fillRect(-18, -20, 36, 4); g.fillStyle = '#5aa0e8'; if (bk.tip < .2) g.fillRect(-16, -18, 32, 6); g.restore(); });
        kam.face = side; yield* tween(1.8, p => { bk.y = -60 + (top + 60) * ez(p); });
        kam.eyes = 'groot'; kam.head = -.25; emote('?', 1.4); yield* wait(1);
        h.eyes = 'vies'; yield* tween(.3, p => { bk.rope = 20 * p; bk.tip = p * .8; });
        const water = particles('front', { until: cur.t + 1, emit: (ps) => { for (let i = 0; i < 4; i++) ps.push(P({ x: bx + (rnd() - .5) * 26, y: bk.y + 10, vx: (rnd() - .5) * 30, vy: 200 + rnd() * 100, grav: 600, life: .9 })); },
          draw: (g, q, k) => { g.fillStyle = `rgba(110,170,255,${.85 * (1 - k * .5)})`; g.fillRect(q.x, Math.min(q.y, FEET), 3, 7); } });
        yield* wait(.6); kam.eyes = 'dicht'; kam.head = 0; emote('sweat', 4); yield* wait(.8); stop(water);
        h.eyes = 'blij'; emote('dots', 1.8, h); yield* H.smug(2);
        // he shakes himself dry, like a dog
        const drops = particles('front', { until: cur.t + 1.2, emit: (ps) => { const c = kp(400, 600); for (let i = 0; i < 3; i++) { const a = rnd() * 7; ps.push(P({ x: c.x, y: c.y, vx: Math.cos(a) * 220, vy: Math.sin(a) * 160 - 60, grav: 500, life: .7 })); } },
          draw: (g, q, k) => { g.fillStyle = `rgba(150,200,255,${1 - k})`; g.fillRect(q.x, q.y, 3, 3); } });
        yield* tween(1.2, p => { kam.sx = 1 + Math.sin(p * 50) * .06; }); kam.sx = 1; stop(drops);
        kam.eyes = 'boos'; emote('angry', 2); yield* tween(1.2, p => { bk.y = top - (top + 80) * p; });
        stop(bucket); yield* H.leave(false); kam.eyes = ''; yield* wait(1);
      },
    };
    /* ---------- bedtime: the little things Kamiel does before bed (each fills `d` seconds) ---------- */
    const mouth = () => kp(30, 400);
    function* idle(d, every) {   // standing there a while, blinking, swaying a little
      let a = 0; while (a < d) { a += st.dt; kam.sq = 1 + Math.sin(a * 1.3) * .006; if (every) every(a); yield; } kam.sq = 1;
    }
    function prop(layer, draw) { return fx(layer, 0, draw); }
    const BEDACT = {
      muts: function* (d) {
        emote('sparks', 1.4); yield* wait(.8);
        withOutfit(rnd() < .55 ? ['slaapmuts', 'pyjama'] : ['slaapmuts']); kam.eyes = 'blij';
        yield* hop(18, .45); emote('hearts', 2); yield* idle(Math.max(3, d - 1.5)); kam.eyes = '';
      },
      tanden: function* (d) {
        const pr = { on: 1 }, foam = particles('front', { emit: (ps) => { if (pr.on && rnd() < .5) { const m = mouth(); ps.push(P({ x: m.x + (rnd() - .5) * 18, y: m.y + (rnd() - .5) * 8, vy: -14 - rnd() * 10, vx: (rnd() - .5) * 14, life: 1 + rnd() })); } },
          draw: (g, p, k) => { g.fillStyle = `rgba(255,255,255,${.9 * (1 - k)})`; const z = 3 + 3 * k; g.fillRect(p.x - z / 2, p.y - z / 2, z, z); } });
        const br = prop('front', (g) => { if (!pr.on) return; const m = mouth(), f = kface(), x = m.x + Math.sin(cur.t * 16) * 6 * f;
          g.fillStyle = '#5fb0e8'; g.fillRect(x - (f > 0 ? 0 : 34), m.y + 2, 34, 6); g.fillStyle = '#fff'; g.fillRect(x + (f > 0 ? 0 : -6) - 2, m.y - 6, 8, 9); g.fillStyle = '#9fd6ff'; g.fillRect(x + (f > 0 ? 0 : -6) - 2, m.y - 6, 8, 3); });
        kam.eyes = 'dicht'; yield* idle(d * .8, (a) => { kam.head = Math.sin(a * 5) * .03; });
        pr.on = 0; stop(br); kam.eyes = 'blij'; emote('sparks', 2); yield* idle(d * .2); stop(foam); kam.eyes = '';
      },
      melk: function* (d) {
        const mug = prop('front', (g) => { const m = mouth(), f = kface(), x = m.x + f * 4, y = m.y + 12;
          g.fillStyle = '#f4f1ea'; g.fillRect(x - 11, y, 22, 22); g.fillStyle = '#d65a5a'; g.fillRect(x - 11, y + 7, 22, 4); g.fillStyle = '#f4f1ea'; g.fillRect(x + (f > 0 ? 11 : -17), y + 5, 6, 10);
          g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; for (let k = 0; k < 2; k++) { g.beginPath(); for (let j = 0; j < 6; j++) { const yy = y - 4 - j * 5, xx = x - 4 + k * 8 + Math.sin(j * .9 + cur.t * 3 + k) * 3; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } });
        let a = 0; while (a < d) { yield* tween(1.2, p => { kam.head = .12 * Math.sin(p * Math.PI); }); kam.eyes = 'blij'; yield* wait(2.5); kam.eyes = ''; yield* wait(1.5 + rnd() * 2); a += 5.5; if (rnd() < .3) emote('hearts', 1.6); }
        stop(mug);
      },
      boek: function* (d) {
        const bk = { flip: 0 };
        const book = prop('front', (g) => { const c = kp(160, 560), f = kface(), x = c.x + f * 26, y = c.y - 4;
          g.fillStyle = '#7a3b2a'; g.fillRect(x - 30, y, 60, 34); g.fillStyle = '#fbf6e8'; g.fillRect(x - 27, y + 2, 26, 30); g.fillRect(x + 1, y + 2, 26, 30);
          g.fillStyle = '#c9c0a8'; for (let k = 0; k < 5; k++) { g.fillRect(x - 24, y + 7 + k * 5, 20, 1); g.fillRect(x + 4, y + 7 + k * 5, 20, 1); }
          if (bk.flip > 0) { g.fillStyle = '#fff'; g.fillRect(x + 1, y + 2, 26 * (1 - bk.flip), 30); } });
        const lamp = prop('back', (g) => { const c = kp(160, 900), x = c.x - kface() * 70, y = FEET - 2; g.fillStyle = '#3a2a1a'; g.fillRect(x - 2, y - 70, 4, 70); g.fillRect(x - 12, y - 2, 24, 3);
          g.fillStyle = '#f2c94c'; g.beginPath(); g.moveTo(x - 16, y - 70); g.lineTo(x + 16, y - 70); g.lineTo(x + 9, y - 88); g.lineTo(x - 9, y - 88); g.fill();
          const gr = g.createRadialGradient(x, y - 70, 2, x, y - 70, 70); gr.addColorStop(0, 'rgba(255,220,130,.45)'); gr.addColorStop(1, 'rgba(255,220,130,0)'); g.fillStyle = gr; g.fillRect(x - 70, y - 140, 140, 140); });
        kam.head = .1; let a = 0;
        while (a < d) {
          yield* wait(3 + rnd() * 3); yield* tween(.5, p => { bk.flip = p; }); bk.flip = 0; a += 5;
          if (rnd() < .35 && a < d - 6) { kam.eyes = 'dicht'; yield* tween(2, p => { kam.head = .1 + .12 * p; }); emote('zzz', 3); yield* wait(3); kam.eyes = 'groot'; emote('!', 1); kam.head = .05; yield* wait(1.2); kam.eyes = ''; kam.head = .1; a += 6; }
        }
        stop(book); stop(lamp); kam.head = 0;
      },
      sterren: function* (d) {
        kam.face = -1; yield* tween(1.2, p => { kam.head = -.28 * ez(p); });
        let a = 0; while (a < d - 2) {
          const sx = W * (.15 + rnd() * .5), sy = 40 + rnd() * 120;
          if (rnd() < .5) fx('screen', 1.2, (g, age) => { const k = age / 1.2, x = sx + 160 * k, y = sy + 50 * k; g.strokeStyle = `rgba(255,255,255,${1 - k})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 40, y - 12); g.stroke(); });
          emote(rnd() < .5 ? 'sparks' : 'stars', 2); yield* wait(3 + rnd() * 3); a += 4.5;
        }
        yield* tween(1.2, p => { kam.head = -.28 * (1 - ez(p)); });
      },
      maan: function* (d) {
        const mo = A.moon && A.moon(); if (!mo) { yield* BEDACT.sterren(d); return; }
        kam.face = mo.x > kx() ? 1 : -1; yield* tween(1.2, p => { kam.head = -.25 * ez(p); });
        kam.eyes = 'blij'; emote('heart', 2); yield* hop(14, .4); yield* wait(1); yield* hop(14, .4);
        yield* idle(Math.max(2, d - 5)); kam.eyes = ''; yield* tween(1, p => { kam.head = -.25 * (1 - p); });
      },
      dieren: function* (d) {
        const near = residents.filter(a => !a.gone && onScreen(a));
        if (!near.length) { yield* BEDACT.gapen(d); return; }
        const per = d / near.length;
        for (const a of near) {
          yield* walkTo(clamp(a.cx - W / 2 + (a.cx < kx() ? 70 : -70), -W / 2 + 80, W / 2 - 80), 55); kam.face = a.cx > kx() ? 1 : -1;
          emote('hearts', 2); a.face = -kam.face; yield* wait(1.6);
          a.busy = true; a.pose = a.pet === 'dobby' ? 'lie' : 'sleep'; emote('zzz', 9999, a);   // tucked in for the night
          yield* wait(Math.max(2, per - 4));
        }
      },
      schaapjes: function* (d) {
        const fx0 = kx() - 170, sh = []; let n = 0;
        const fence = prop('back', (g) => { g.fillStyle = '#8a5a2b'; for (const dx of [-26, 26]) g.fillRect(fx0 + dx - 3, FEET - 46, 6, 46); g.fillRect(fx0 - 32, FEET - 40, 64, 5); g.fillRect(fx0 - 32, FEET - 22, 64, 5); });
        const sheep = prop('back', (g) => { for (const q of sh) {
          const k = clamp((cur.t - q.t0) / 3.2, 0, 1), x = fx0 - 130 + 260 * k, y = FEET - 4 - Math.max(0, Math.sin(clamp((k - .3) / .4, 0, 1) * Math.PI)) * 70, bob = Math.sin(cur.t * 14) * (k < .3 || k > .7 ? 1.5 : 0);
          if (k >= 1) continue;
          g.fillStyle = '#2a2a2a'; g.fillRect(x - 10, y - 8, 3, 8); g.fillRect(x + 7, y - 8, 3, 8);
          g.fillStyle = '#f7f5ef'; for (const [ox, oy, rr] of [[-8, -16, 9], [0, -20, 10], [8, -16, 9], [0, -12, 9]]) g.fillRect(x + ox - rr, y + oy - rr + bob, rr * 2, rr * 2);
          g.fillStyle = '#2a2a2a'; g.fillRect(x + 12, y - 24 + bob, 9, 9); g.fillStyle = '#fff'; g.fillRect(x + 17, y - 22 + bob, 2, 2);
          if (k > .5 && !q.counted) { q.counted = true; n++; }
          if (q.counted) { g.font = '22px VT323, monospace'; g.fillStyle = `rgba(255,255,255,${1 - (k - .5) * 2})`; g.fillText(String(q.no), fx0 - 6, FEET - 90 - (k - .5) * 40); }
        } });
        kam.face = -1; let a = 0, no = 0;
        while (a < d) { sh.push({ t0: cur.t, no: ++no }); if (sh.length > 4) sh.shift(); yield* wait(2.4); a += 2.4; if (no === 5) kam.eyes = 'dicht'; if (no === 9) emote('zzz', 4); }
        yield* wait(3); stop(fence); stop(sheep); kam.eyes = '';
      },
      kussen: function* (d) {
        const pl = { y: 0 };
        const pil = prop('front', (g) => { const c = kp(200, -60), f = kface(), x = c.x + f * 10 + Math.sin(cur.t * 9) * 8, y = c.y - 10 + pl.y;
          g.fillStyle = '#f2f4ff'; g.fillRect(x - 30, y - 14, 60, 28); g.fillStyle = '#c9cfe8'; g.fillRect(x - 30, y + 10, 60, 4); g.fillStyle = '#9fb3ff'; g.fillRect(x - 6, y - 4, 12, 8); });
        const feathers = particles('front', { emit: (ps) => { if (rnd() < .15) { const c = kp(200, -60); ps.push(P({ x: c.x + (rnd() - .5) * 50, y: c.y - 10, vx: (rnd() - .5) * 30, vy: 15 + rnd() * 10, life: 3 + rnd() * 2 })); } },
          draw: (g, p, k) => { g.fillStyle = `rgba(255,255,255,${1 - k})`; g.fillRect(p.x + Math.sin(p.age * 3) * 6, p.y, 6, 2); } });
        kam.eyes = 'blij'; yield* idle(d * .75, (a) => { pl.y = Math.abs(Math.sin(a * 4)) * -10; kam.head = Math.sin(a * 4) * .04; });
        stop(feathers); emote('hearts', 2); yield* idle(d * .25); stop(pil); kam.eyes = '';
      },
      gapen: function* (d) {
        let a = 0;
        while (a < d) {
          yield* tween(1.4, p => { const e = ez(p); kam.sq = 1 + .12 * e; kam.head = -.14 * e; }); kam.eyes = 'dicht'; kam.mouth = .9;
          yield* wait(1.6); kam.mouth = 0; yield* tween(1, p => { kam.sq = 1.12 - .12 * p; kam.head = -.14 * (1 - p); });
          kam.eyes = ''; if (rnd() < .5) emote('zzz', 3); yield* idle(4 + rnd() * 5); a += 9;
        }
      },
      bloemen: function* (d, B, SPOT, HX) {
        yield* walkTo(HX - 200, 45); kam.face = 1;
        const can = prop('front', (g) => { const m = kp(40, 420), f = kface(), x = m.x + f * 14, y = m.y + 6;
          g.fillStyle = '#3f8f5a'; g.fillRect(x - 12, y, 26, 18); g.fillRect(x + f * 14, y + 2, 16 * f || 16, 4); g.fillStyle = '#2f6f45'; g.fillRect(x - 12, y + 14, 26, 4); });
        const drops = particles('front', { emit: (ps) => { if (rnd() < .5) { const m = kp(40, 420), f = kface(); ps.push(P({ x: m.x + f * 44, y: m.y + 8, vx: f * 20, vy: 40, grav: 300, life: .7 })); } },
          draw: (g, p, k) => { g.fillStyle = `rgba(150,200,255,${1 - k})`; g.fillRect(p.x, p.y, 2, 4); } });
        yield* idle(d * .7, (a) => { kam.head = .12; }); stop(drops); stop(can); kam.head = 0;
        emote('sparks', 2); yield* idle(d * .3); yield* walkTo(SPOT, 45);
      },
      lantaarn: function* (d, B, SPOT, HX) {
        yield* walkTo(B.geom ? HX - (B.geom().HX - B.geom().LANT) : HX - 216, 45); kam.face = 1; yield* wait(1.2);
        emote('sparks', 1.2); yield* tween(1.5, p => { B.lantern = p; }); kam.eyes = 'blij'; yield* idle(Math.max(2, d - 6)); kam.eyes = '';
        yield* walkTo(SPOT, 45);
      },
    };
    /* ---------- building blocks (generators: one step per frame) ---------- */
    function* wait(s) { let a = 0; while (a < s) { a += st.dt; yield; } }
    function* tween(s, fn) { let a = 0; for (;;) { a += st.dt; const p = Math.min(1, a / s); fn(p); if (p >= 1) return; yield; } }
    function* until(cond, max) { let a = 0; while (!cond() && a < (max || 60)) { a += st.dt; yield; } }
    function* walkTo(x, speed, rate) {
      speed = speed || 70; const d = x > kam.x ? 1 : -1;
      kam.face = d; kam.pose = 'walk'; kam.rate = rate || 6 * Math.max(.6, speed / 70);
      while ((x - kam.x) * d > 0) { kam.x = d > 0 ? Math.min(x, kam.x + speed * st.dt) : Math.max(x, kam.x - speed * st.dt); yield; }
      kam.pose = '';
    }
    function* actorTo(a, x, speed) {
      const d = x > a.cx ? 1 : -1; a.face = d; a.pose = 'walk'; a.rate = 6 * Math.max(.6, speed / 70);
      while ((x - a.cx) * d > 0) { a.cx = d > 0 ? Math.min(x, a.cx + speed * st.dt) : Math.max(x, a.cx - speed * st.dt); yield; }
      a.pose = 'stand';
    }
    // to the next scene, the camera following along
    function* travel(d, speed, o) {
      o = o || {};
      const target = A.center(d);
      kam.face = o.face || d; kam.pose = o.pose === undefined ? 'walk' : o.pose; kam.rate = o.rate || 6 * Math.max(.6, speed / 70);
      for (;;) {
        const c = A.cam(), nx = c + d * speed * st.dt;
        if ((nx - target) * d >= 0) { A.setCam(target); break; }
        A.setCam(nx); if (o.each) o.each(); yield;
      }
      kam.pose = ''; A.arrive();
    }
    function* par() { let live = Array.prototype.slice.call(arguments); while (live.length) { live = live.filter(g => !g.next().done); if (live.length) yield; } }
    function* hop(height, secs) { yield* tween(.12, p => { kam.sq = 1 - .12 * p; }); yield* tween(secs || .5, p => { kam.sq = 1; kam.y = Math.sin(p * Math.PI) * height; }); kam.y = 0; yield* tween(.12, p => { kam.sq = .9 + .1 * p; }); kam.sq = 1; }
    function* shiver(secs, amp) { const x0 = kam.x; yield* tween(secs, () => { kam.x = x0 + (rnd() - .5) * (amp || 3); }); kam.x = x0; }
    // walk toward the camera until a point of his frame sits at (W/2, ty)
    function* approach(sTo, fx_, fy, ty, secs) {
      const f = kface(), x0 = kam.x, s0 = kam.s, f0 = kfeet(), w = 128.3 * sTo, h = 225 * sTo;
      const xTo = -(-w / 2 + fx_ / 780 * w) * (f > 0 ? -1 : 1), feetTo = ty + h - fy / 1370 * h;
      kam.pose = 'walk'; kam.rate = 4;
      yield* tween(secs, p => { const e = ez(p); kam.s = lerp(s0, sTo, e); kam.x = lerp(x0, xTo, e); kam.feet = lerp(f0, feetTo, e); });
      kam.pose = '';
    }
    function* backOff(secs) {
      const x0 = kam.x, s0 = kam.s, f0 = kfeet(), b0 = kam.blur;
      kam.pose = 'walk'; kam.rate = -4;
      yield* tween(secs, p => { const e = ez(p); kam.s = lerp(s0, 1, e); kam.x = lerp(x0, 0, e); kam.feet = lerp(f0, FEET, e); kam.blur = lerp(b0, 0, e); });
      kam.pose = ''; kam.feet = null; kam.blur = 0;
    }
    // the whole picture moves: zoom, tilt, shake
    function view(v) {
      cur.post = (g, pc) => {
        g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
        g.translate(W / 2 + (v.dx || 0), H / 2 + (v.dy || 0)); g.rotate(v.rot || 0); g.scale(v.z || 1, v.z || 1);
        g.translate(-(v.cx === undefined ? W / 2 : v.cx), -(v.cy === undefined ? H / 2 : v.cy));
        g.drawImage(pc, 0, 0); g.restore();
        if (v.glitch) glitch(g, pc, v.glitch);
      };
      return v;
    }
    function glitch(g, pc, amount) {
      for (let k = 0; k < 3 + amount * 10; k++) {
        const y = Math.floor(rnd() * H), hh = 3 + Math.floor(rnd() * 26 * amount), dx = (rnd() - .5) * 90 * amount;
        g.drawImage(pc, 0, y, W, hh, dx, y, W, hh);
      }
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .25 * amount; g.drawImage(pc, 6 * amount, 0); g.restore();
    }
    const shake = (v, amp) => { v.dx = (rnd() - .5) * 2 * amp; v.dy = (rnd() - .5) * 2 * amp; };
    function withOutfit(add) {   // try something on for the event; his own clothes come back afterwards
      const O = KamielOutfits.OUTFITS, slots = add.map(id => (O.find(o => o.id === id) || {}).slot);
      kam.outfit = A.outfit().filter(id => !slots.includes((O.find(o => o.id === id) || {}).slot)).concat(add);
    }
    const sideOfRoom = () => kam.x > 0 ? -1 : kam.x < 0 ? 1 : (rnd() < .5 ? -1 : 1);

    /* ---------- living paintings: the five tableaux ---------- */
    const tabIs = (id) => { const T = A.tableau && A.tableau(); return !!T && T.id === id; };
    const castOn = () => PETS.filter(p => !(cfg.off || []).includes(p));
    // a prop: an uploaded element if there is one (fitted into the box, standing on its bottom), otherwise the drawn one
    function piece(g, id, x, y, w, h, draw) {
      const im = A.pieceImg && A.pieceImg(id);
      if (im) { const h2 = Math.min(h * 1.6, w * im.height / im.width); g.drawImage(im, x, y + h - h2, w, h2); return; }
      draw(g);
    }
    const PX = (g) => (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h)); };
    function halo(g, p, r, a) { g.save(); g.globalAlpha = a === undefined ? .9 : a; g.strokeStyle = '#ffd84a'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x, p.y, r, r * .32, 0, 0, 7); g.stroke();
      g.globalAlpha *= .3; g.lineWidth = 8; g.stroke(); g.restore(); }
    // everybody walks in to their place
    function* tabEnter(list, kamTo) {
      yield* par(...list.map(([a, x, sp]) => actorTo(a, x, sp || 70)), kamTo === undefined ? wait(0) : walkTo(kamTo, 80));
    }
    // a pet-shaped little moment: a hop, a look around, a scratch
    function* petFidget(a) {
      const r0 = rnd(), keep = a.lockPose ? a.pose : null;
      if (r0 < .3) { hold(a, null); yield* petJump(a, 10 + rnd() * 10, .3); if (keep) hold(a, keep); }
      else if (r0 < .55) { a.face = -a.face; yield* wait(1.2 + rnd()); a.face = -a.face; }
      else if (r0 < .75) { emote(pick(['heart', 'dots', '?', 'notes']), 1.6, a); yield* wait(1.6); }
      else { yield* tween(1, p => { a.sx = 1 + Math.sin(p * 20) * .05; }); a.sx = 1; }
    }
    // run little moments one after the other until the day of the painting is over
    function* tabLife(id, moments) {
      while (tabIs(id)) {
        yield* wait(2.5 + rnd() * 5);
        if (!tabIs(id)) break;
        const m = pick(moments); yield* m();
      }
    }

    const TAB = {
      /* ----- the living nativity scene: Heidi is the baby, Kamiel is Joseph, Snoet is Mary, the others angel, shepherd, ox and donkey ----- */
      kerststal: function* (id) {
        const cx = W / 2, pets = castOn(), roles = {};
        const want = { maria: 'snoet', engel: 'dobby', herder: 'wifi', os: 'pebbels', ezel: 'pippa' }, left = pets.slice();
        for (const r of ['maria', 'engel', 'herder', 'os', 'ezel']) { const n = left.includes(want[r]) ? want[r] : left[0]; if (n) { roles[r] = n; left.splice(left.indexOf(n), 1); } }
        const ST = { star: 0 }, MX = cx + 20, MY = FEET + 2;
        const night = () => !!(A.night && A.night());
        // the stable: weathered blue-grey timber (so Kamiel's brown stands out), a deep thatched roof, a warm glow inside,
        // a lantern on the beam, hay bales, straw on the floor
        fx('ground', 0, (g) => piece(g, 'kerst_stal', cx - 340, FEET - 400, 680, 404, (g) => {
          const R = PX(g), L = cx - 300, Rr = cx + 300, top = FEET - 270;
          // inside: dark, with the warm light of the lantern
          R(L, top, Rr - L, FEET - top, '#1d2230');
          const gl = g.createRadialGradient(MX, FEET - 120, 10, MX, FEET - 120, 300); gl.addColorStop(0, 'rgba(255,190,110,.55)'); gl.addColorStop(.6, 'rgba(160,100,60,.18)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = gl; g.fillRect(L, top, Rr - L, FEET - top);
          // back wall boards, barely lit
          for (let i = 0; i < 15; i++) { g.fillStyle = `rgba(120,135,150,${.10 + (i % 3) * .03})`; g.fillRect(L + i * 40 + 2, top + 4, 36, FEET - top - 4); }
          // posts and beam: grey-blue wood with knots and highlights
          const post = (x, w) => { R(x, top - 6, w, FEET - top + 8, '#56606c'); R(x, top - 6, 4, FEET - top + 8, '#7d8896'); R(x + w - 4, top - 6, 4, FEET - top + 8, '#3e4651');
            for (let k = 0; k < 4; k++) R(x + w / 2 - 3, top + 40 + k * 60, 6, 5, '#3a414b'); };
          post(L - 16, 26); post(Rr - 10, 26); post(cx - 132, 18); post(cx + 168, 18);
          R(L - 24, top - 18, Rr - L + 48, 20, '#5f6a77'); R(L - 24, top - 18, Rr - L + 48, 4, '#8592a0'); R(L - 24, top, Rr - L + 48, 3, '#3a414b');
          R(L - 6, top + 2, 70, 8, '#56606c'); R(Rr - 64, top + 2, 70, 8, '#56606c');   // the braces
          // the thatched roof: layers of straw, a sawtooth fringe
          const apex = FEET - 392, eL = L - 60, eR = Rr + 60, eY = top - 14;
          g.fillStyle = '#9a7a33'; g.beginPath(); g.moveTo(eL, eY); g.lineTo(cx, apex); g.lineTo(eR, eY); g.closePath(); g.fill();
          for (let k = 0; k < 5; k++) { const yk = eY - k * 22, sh = 1 - k / 5;
            g.fillStyle = k % 2 ? '#d7b45c' : '#c49d48'; g.beginPath();
            const xl = eL + (cx - eL) * (k * 22) / (eY - apex), xr = eR - (eR - cx) * (k * 22) / (eY - apex);
            g.moveTo(xl, yk); for (let x = xl; x <= xr; x += 12) g.lineTo(x + 6, yk + 8 + (Math.floor(x / 12) % 2) * 4); g.lineTo(xr, yk); g.lineTo(cx, apex + 4); g.closePath(); g.fill();
            g.strokeStyle = 'rgba(110,80,25,.45)'; g.lineWidth = 1.5; for (let x = xl + 8; x < xr; x += 9) { g.beginPath(); g.moveTo(x, yk - 6 * sh); g.lineTo(x + 3, yk + 6); g.stroke(); } }
          g.fillStyle = '#efd88a'; g.beginPath(); g.moveTo(cx - 10, apex + 2); g.lineTo(cx, apex - 6); g.lineTo(cx + 10, apex + 2); g.fill();
          // hay bales, left and right
          const bale = (x, y, w, h) => { R(x, y, w, h, '#d4b04e'); R(x, y, w, 4, '#ecd07a'); R(x, y + h - 4, w, 4, '#a98734'); R(x + w * .3, y, 3, h, '#9c7c2e'); R(x + w * .7, y, 3, h, '#9c7c2e');
            g.strokeStyle = 'rgba(140,110,40,.55)'; g.lineWidth = 1; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(x + 4 + k * w / 8, y + 6); g.lineTo(x + 8 + k * w / 8, y + h - 6); g.stroke(); } };
          bale(L + 8, FEET - 46, 90, 46); bale(L + 30, FEET - 86, 70, 40); bale(Rr - 104, FEET - 50, 96, 50);
          // straw on the floor
          g.fillStyle = 'rgba(222,190,100,.9)'; g.beginPath(); g.ellipse(cx, FEET + 3, 320, 14, 0, 0, 7); g.fill();
          g.strokeStyle = 'rgba(170,130,50,.9)'; g.lineWidth = 2; for (let k = 0; k < 60; k++) { const x = cx - 300 + (k * 137 % 600), y = FEET - 6 + (k * 31 % 14); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12 - (k % 4) * 7, y - 5); g.stroke(); }
        }));
        // the lantern on the beam (also lit in the screen layer at night)
        const lanX = cx - 60, lanY = FEET - 240;
        fx('ground', 0, (g) => { const R = PX(g); R(lanX - 1, FEET - 288, 2, 40, '#222'); R(lanX - 10, lanY - 8, 20, 4, '#2b2b2b'); R(lanX - 8, lanY - 4, 16, 22, '#2b2b2b');
          R(lanX - 6, lanY - 2, 12, 18, night() ? '#ffd27a' : '#e8c070'); R(lanX - 10, lanY + 18, 20, 4, '#2b2b2b'); });
        fx('screen', 0, (g) => { if (!night()) return; g.save(); g.globalCompositeOperation = 'lighter';
          const k = .85 + .15 * Math.sin(cur.t * 3.1) * Math.sin(cur.t * 1.7);
          let gl = g.createRadialGradient(lanX, lanY + 8, 2, lanX, lanY + 8, 180); gl.addColorStop(0, `rgba(255,190,90,${.35 * k})`); gl.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gl; g.fillRect(lanX - 180, lanY - 172, 360, 360);
          gl = g.createRadialGradient(MX, FEET - 60, 8, MX, FEET - 60, 200); gl.addColorStop(0, 'rgba(255,225,150,.30)'); gl.addColorStop(1, 'rgba(255,225,150,0)'); g.fillStyle = gl; g.fillRect(MX - 200, FEET - 260, 400, 280);
          g.restore(); });
        // the star of Bethlehem, with a soft beam of light down onto the manger
        fx('sky', 0, (g) => piece(g, 'kerst_ster', MX - 40, 22, 80, 80, (g) => {
          const x = MX, y = 62, tw = 1 + Math.sin(cur.t * 2.3) * .1 + ST.star * .5;
          const gl = g.createRadialGradient(x, y, 2, x, y, 80 * tw); gl.addColorStop(0, 'rgba(255,244,190,.9)'); gl.addColorStop(1, 'rgba(255,244,190,0)'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, 80 * tw, 0, 7); g.fill();
          g.fillStyle = '#fffbe2'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = -Math.PI / 2 + k * Math.PI / 8, r = (k % 2 ? 5 : (k % 4 === 0 ? 26 : 13)) * tw; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill();
        }));
        fx('screen', 0, (g) => { g.save(); g.globalCompositeOperation = 'lighter'; const a = (night() ? .10 : .05) * (1 + ST.star);
          const gr = g.createLinearGradient(0, 70, 0, FEET); gr.addColorStop(0, `rgba(255,245,200,${a})`); gr.addColorStop(1, 'rgba(255,245,200,0)'); g.fillStyle = gr;
          g.beginPath(); g.moveTo(MX - 8, 70); g.lineTo(MX + 8, 70); g.lineTo(MX + 90, FEET - 20); g.lineTo(MX - 90, FEET - 20); g.closePath(); g.fill(); g.restore(); });
        // the baby: Heidi in the manger, swaddled, with a halo
        const h = actor({ set: 'heidi', s: .42, cx: MX, feet: MY - 22, face: 1, eyes: 'dicht', outfit: [] });
        fx('front', 0, (g) => { halo(g, A.llamaPoint(h, 250, -70), 20); });
        fx('front', 0, (g) => piece(g, 'kerst_kribbe', MX - 74, MY - 70, 148, 72, (g) => {
          const R = PX(g);
          g.fillStyle = '#f4efe2'; g.beginPath(); g.ellipse(MX, MY - 42, 46, 12, 0, 0, 7); g.fill();   // the swaddling cloth
          R(MX - 70, MY - 18, 12, 20, '#4b5560'); R(MX + 58, MY - 18, 12, 20, '#4b5560');   // legs, crossed
          R(MX - 64, MY - 46, 128, 30, '#66717e'); R(MX - 64, MY - 46, 128, 5, '#8c98a6'); R(MX - 64, MY - 20, 128, 4, '#454d57');
          for (let k = 0; k < 4; k++) R(MX - 60 + k * 32, MY - 40, 2, 20, '#4f5964');
          g.fillStyle = '#e6c564'; for (let i = 0; i < 26; i++) { g.save(); g.translate(MX - 62 + i * 4.8, MY - 46); g.rotate((i % 7 - 3) * .18); g.fillRect(-1, -9, 2, 11); g.restore(); }
        }));
        // Joseph: Kamiel with a staff and a scarf
        withOutfit(['sjaal']);
        fx('front', 0, (g) => { const f = kface(), x = kx() + f * 58 * kam.s, R = PX(g); R(x - 3, FEET - 245 * kam.s, 6, 245 * kam.s, '#6a4a2a'); R(x - 3, FEET - 245 * kam.s, 6, 4, '#8a6a42');
          g.strokeStyle = '#6a4a2a'; g.lineWidth = 6; g.beginPath(); g.arc(x + f * 12, FEET - 245 * kam.s, 12, Math.PI, f > 0 ? 0 : Math.PI * 2, f < 0); g.stroke(); });
        const A_ = {};
        const spots = { maria: [MX + 112, -1, 'sit'], engel: [MX + 4, 1, 'up'], herder: [cx - 290, 1, 'stand'], os: [MX + 215, -1, 'down'], ezel: [cx - 238, 1, 'sit'] };
        for (const r in roles) A_[r] = pet(roles[r], spots[r][0] > cx ? 1 : -1);
        if (A_.engel) { A_.engel.layer = 'front'; }
        const P_ = (a, dx, dy) => A.petAt(a, dx, dy);
        const poly = (g, a, pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([dx, dy], i) => { const q = P_(a, dx, dy); if (i) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }); g.closePath(); g.fill(); };
        // the angel's wings: behind Dobby (so in the layer before him), from his shoulders, feathered, beating slowly
        fx('back', 0, (g) => { const E = A_.engel; if (!E || E.alpha <= 0 || !A.petAt) return;
          const sh = P_(E, 4, 5), u = sh.u, beat = Math.sin(cur.t * 4) * .22;
          for (const side of [-1, 1]) {
            g.save(); g.translate(sh.x, sh.y); g.scale(side * sh.dir * -1, 1); g.rotate(-.5 + beat * (side > 0 ? 1 : .7));
            for (let row = 0; row < 3; row++) for (let k = 0; k < 6 - row; k++) {
              const x = (4 + k * 3.2) * u, y = (-4 + row * 3 - k * 1.2) * u, len = (7 - row * 1.5 + k * .4) * u;
              g.fillStyle = row === 0 ? '#ffffff' : row === 1 ? '#eef3fb' : '#d8e2f2';
              g.beginPath(); g.ellipse(x, y + len / 2, 1.8 * u, len / 2, .25, 0, 7); g.fill();
            }
            g.restore();
          }
        });
        // what they wear: Mary's blue mantle, the angel's halo, the shepherd's head cloth and crook, the ox's horns, the donkey's ears
        fx('front', 0, (g) => {
          if (!A.petAt) return;
          const M = A_.maria; if (M && M.alpha > 0) {
            poly(g, M, [[-1, -5], [2, -8], [6, -8], [9, -4], [11, 3], [13, 10], [8, 11], [5, 4], [3, 0], [0, -2]], '#3559b8');
            poly(g, M, [[-1, -5], [2, -8], [6, -8], [6, -6.6], [2, -6.6], [0, -3.6]], '#e9eef8');
            poly(g, M, [[9, -4], [11, 3], [13, 10], [11.6, 10], [9.8, 3.4], [8, -3]], '#24448f'); }
          const E = A_.engel; if (E && E.alpha > 0) { const q = P_(E, 1, E.pose === 'up' ? -9 : -7); halo(g, q, 4.5 * q.u); }
          const Hd = A_.herder; if (Hd && Hd.alpha > 0) {
            poly(g, Hd, [[-2, -4], [1, -7], [5, -7], [8, -3], [9, 4], [6, 5], [5, 0], [1, -1]], '#b9905a');
            poly(g, Hd, [[-2, -4.4], [1, -7.4], [5, -7.4], [8, -3.4], [8, -2.2], [5, -6], [1, -6], [-1.6, -3.2]], '#7a3b2a');
            const f = P_(Hd, -3, 10), R = PX(g), u = f.u; R(f.x - u * .6, f.y - 14 * u, u * 1.2, Hd.feet - f.y + 14 * u, '#6a4a2a');
            g.strokeStyle = '#6a4a2a'; g.lineWidth = u * 1.2; g.beginPath(); g.arc(f.x + f.dir * 2 * u, f.y - 14 * u, 2 * u, Math.PI, f.dir > 0 ? 0 : Math.PI * 2, f.dir < 0); g.stroke(); }
          const O = A_.os; if (O && O.alpha > 0) { for (const dx of [0, 4]) { const b = P_(O, dx + .5, -5.5), u = b.u; g.strokeStyle = '#efe4c4'; g.lineWidth = 1.6 * u; g.lineCap = 'round';
            g.beginPath(); g.moveTo(b.x, b.y); g.quadraticCurveTo(b.x + (dx ? 1 : -1) * 3 * u * b.dir * -1, b.y - 2 * u, b.x + (dx ? 1 : -1) * 2 * u * b.dir * -1, b.y - 5 * u); g.stroke(); } }
          const Z = A_.ezel; if (Z && Z.alpha > 0) { for (const dx of [1, 4]) { const b = P_(Z, dx, -5), u = b.u, ang = (dx === 1 ? -.25 : .35) * -b.dir;
            g.save(); g.translate(b.x, b.y); g.rotate(ang); g.fillStyle = '#7b7b80'; g.beginPath(); g.ellipse(0, -5 * u, 1.6 * u, 5.5 * u, 0, 0, 7); g.fill();
            g.fillStyle = '#d6b2b2'; g.beginPath(); g.ellipse(0, -5 * u, .7 * u, 4 * u, 0, 0, 7); g.fill(); g.fillStyle = '#2a2a2e'; g.fillRect(-1.4 * u, -10.8 * u, 2.8 * u, 1.4 * u); g.restore(); } }
        });
        yield* tabEnter(Object.keys(A_).map(r => [A_[r], spots[r][0], 80]), MX - 150 - W / 2);
        for (const r in A_) { A_[r].face = spots[r][1]; const ps = spots[r][2]; if (ps !== 'stand') hold(A_[r], A_[r].pet === 'dobby' && ps !== 'down' ? 'up' : (A_[r].pet === 'dobby' ? 'lie' : ps)); }
        if (A_.engel) { hold(A_.engel, 'up'); A_.engel.feet = FEET - 200; }
        kam.face = 1; kam.head = .1;
        const bob = fx('front', 0, () => { if (A_.engel) A_.engel.lift = 6 + Math.sin(cur.t * 1.6) * 7; });
        yield* tabLife(id, [
          function* () { h.eyes = ''; yield* tween(2, p => { h.r = Math.sin(p * 16) * .07; }); h.r = 0; emote(pick(['tears', '!', 'heart']), 1.8, h); yield* wait(1.4); h.eyes = 'dicht'; },
          function* () {   // the baby climbs out; Joseph puts her back
            h.eyes = 'blij'; yield* tween(1.2, p => { h.feet = MY - 22 - 36 * ez(p); }); emote('!', 1.2); kam.eyes = 'groot';
            yield* walkTo(MX - 90 - W / 2, 80); kam.head = .16; yield* tween(1, p => { h.feet = MY - 58 + 36 * ez(p); }); h.eyes = 'vies'; emote('dots', 1.5);
            kam.eyes = ''; kam.head = .1; yield* walkTo(MX - 150 - W / 2, 60); kam.face = 1; h.eyes = 'dicht';
          },
          function* () { if (!A_.engel) return; const E = A_.engel; yield* tween(5, p => { E.cx = MX + 4 + Math.sin(p * Math.PI * 2) * 150; E.face = Math.cos(p * Math.PI * 2) > 0 ? 1 : -1; }); E.cx = MX + 4; E.face = 1; emote('notes', 2, E); },
          function* () { const Hd = A_.herder; if (!Hd) return; hold(Hd, null); yield* actorTo(Hd, cx - 200, 36); yield* wait(1.5); emote('?', 1.2, Hd); yield* actorTo(Hd, spots.herder[0], 36); Hd.face = 1; },
          function* () { ST.star = 1; emote('sparks', 2); for (const r in A_) emote('!', 1.2, A_[r]); yield* wait(2.6); ST.star = 0; },
          function* () { kam.eyes = 'dicht'; kam.mouth = .7; kam.head = -.08; yield* wait(1.5); kam.mouth = 0; kam.head = .1; kam.eyes = ''; },
          function* () { const M = A_.maria; if (!M) return; hold(M, null); yield* actorTo(M, MX + 70, 40); M.face = -1; emote('heart', 2, M); emote('heart', 2, h); yield* wait(2.4); yield* actorTo(M, spots.maria[0], 40); M.face = -1; hold(M, 'sit'); },
          function* () { const O = A_.os, Z = A_.ezel; const a = pick([O, Z].filter(Boolean)); if (!a) return; emote(pick(['zzz', 'heart', 'dots']), 2.5, a); yield* wait(2.5); },
          function* () { h.eyes = 'dicht'; emote('zzz', 4, h); yield* wait(4); },
        ]);
        stop(bob);
      },

      /* ----- The Last Supper (Leonardo): Heidi in the middle with a halo, everyone behind one long table ----- */
      avondmaal: function* (id) {
        const cx = W / 2, top = FEET - 60, pets = castOn();
        // the room: a back wall with three windows behind Heidi and dark wall hangings, like Leonardo's
        fx('ground', 0, (g) => piece(g, 'avondmaal_zaal', cx - 380, FEET - 330, 760, 330, (g) => {
          const R = PX(g); R(cx - 380, FEET - 330, 760, 330, '#c8b48e'); R(cx - 380, FEET - 330, 760, 16, '#8c7650');
          for (let i = 0; i < 4; i++) { R(cx - 370 + i * 60, FEET - 300 + i * 6, 46, 230 - i * 12, '#3c3428'); R(cx + 324 - i * 60, FEET - 300 + i * 6, 46, 230 - i * 12, '#3c3428'); }
          for (const [dx, w, hh] of [[-150, 70, 120], [0, 110, 150], [150, 70, 120]]) { R(cx + dx - w / 2 - 6, FEET - 290, w + 12, hh + 12, '#8c7650'); R(cx + dx - w / 2, FEET - 284, w, hh, '#9fc3dc');
            R(cx + dx - w / 2, FEET - 284 + hh * .62, w, hh * .38, '#7fa37a'); }
          g.fillStyle = '#8c7650'; g.beginPath(); g.arc(cx, FEET - 292, 62, Math.PI, 0); g.lineTo(cx + 62, FEET - 284); g.lineTo(cx - 62, FEET - 284); g.fill();
        }));
        const h = actor({ set: 'heidi', s: .8, cx, feet: FEET - 4, face: -1, eyes: 'dicht', outfit: [] });
        fx('back', 0, (g) => halo(g, A.llamaPoint(h, 250, -40), 34, .8));
        const seat = [cx - 330, cx - 260, cx + 150, cx + 220, cx + 290];
        const gang = pets.map((n, i) => { const a = pet(n, seat[i] < cx ? -1 : 1); a.feet = FEET - 34; return a; });
        withOutfit([]); kam.outfit = [];
        // the table, in front of everyone: long white cloth, bread, cups, plates
        const T = { bread: 6, cup: 0 };
        fx('front', 0, (g) => piece(g, 'avondmaal_tafel', cx - 360, top - 10, 720, FEET - top + 14, (g) => {
          const R = PX(g); R(cx - 360, top, 720, FEET - top + 4, '#f1ede2'); R(cx - 360, top, 720, 6, '#ddd6c4');
          g.strokeStyle = 'rgba(150,140,120,.35)'; g.lineWidth = 1; for (let i = 0; i < 24; i++) { g.beginPath(); g.moveTo(cx - 350 + i * 30, top + 8); g.lineTo(cx - 350 + i * 30 + 4, FEET); g.stroke(); }
          R(cx - 360, top + 22, 720, 3, '#b9a77e');
          for (let i = 0; i < 9; i++) { const x = cx - 320 + i * 80; R(x, top - 4, 26, 4, '#d6d0c2'); if (i < T.bread) { g.fillStyle = '#c8924a'; g.beginPath(); g.ellipse(x + 13, top - 7, 9, 5, 0, 0, 7); g.fill(); } }
          for (let i = 0; i < 6; i++) { const x = cx - 290 + i * 116 + (i === 2 ? 30 : 0); R(x, top - 16, 8, 12, '#b98b3a'); R(x - 2, top - 18, 12, 3, '#d9ad5a'); }
          if (T.cup) { R(cx - 40, top - 10 - T.cup * 30, 10, 10, '#b98b3a'); }
        }));
        yield* tabEnter(gang.map((a, i) => [a, seat[i], 70]), -120);
        gang.forEach(a => { a.face = a.cx < cx ? 1 : -1; hold(a, a.pet === 'dobby' ? 'up' : 'sit'); });
        kam.face = 1; kam.s = .85; kam.feet = FEET - 4; h.eyes = '';
        yield* tabLife(id, [
          function* () {   // "one of you…": everyone turns to their neighbour, in uproar
            h.pose = 'tilt'; yield* wait(1); emote('!?', 2, h); gang.forEach(a => { a.face = -a.face; emote(pick(['!?', '!', '?']), 1.8, a); }); emote('!?', 1.8);
            yield* wait(2.5); gang.forEach(a => { a.face = a.cx < cx ? 1 : -1; }); h.pose = 'stand';
          },
          function* () { const w = gang.find(a => a.pet === 'wifi'); if (!w || T.bread <= 0) return; hold(w, null); const x0 = w.cx;
            yield* petJump(w, 40, .4); T.bread--; emote('heart', 1.4, w); yield* wait(.6); yield* actorTo(w, x0, 60); w.face = w.cx < cx ? 1 : -1; hold(w, 'sit'); },
          function* () { kam.head = .1; T.cup = 1; yield* wait(1.6); T.cup = 0; kam.head = 0; emote('heart', 1.2); },
          function* () { const c = gang.find(a => a.pet === 'pippa'); if (!c) return; emote('dots', 1.2, c); yield* wait(1);
            const cupX = c.cx + (c.face > 0 ? 30 : -30); particles('front', { until: cur.t + .1, emit: (ps) => ps.push(P({ x: cupX, y: top - 14, vx: (c.face > 0 ? 1 : -1) * 60, vy: -80, grav: 700, life: .7 })),
              draw: (g, p) => { g.fillStyle = '#b98b3a'; g.fillRect(p.x - 4, Math.min(p.y, FEET), 8, 10); } }); yield* wait(.8); emote('!', 1.2); },
          function* () { if (T.bread <= 0) T.bread = 6; h.head = .15; yield* wait(1); T.bread = Math.max(0, T.bread - 2); h.head = 0; emote('heart', 1.4, h); },
          function* () { const a = pick(gang); if (!a) return; emote('zzz', 3, a); yield* wait(3); },
          function* () { const a = pick(gang); if (a) yield* petFidget(a); },
          function* () { h.eyes = 'dicht'; kam.eyes = 'dicht'; yield* wait(3); h.eyes = ''; kam.eyes = ''; },
        ]);
      },

      /* ----- New Year's Eve: a party all day, everyone in their best suit, Heidi drunk from noon, fireworks far too early ----- */
      oudjaar: function* (id) {
        const cx = W / 2, pets = castOn(), now0 = () => (A.now ? A.now() : new Date());
        const drunkNow = () => { const d = now0(), m = d.getHours() * 60 + d.getMinutes() + (d.getDate() === 1 ? 24 * 60 : 0); return clamp((m - 11.5 * 60) / (3.5 * 60), 0, 1); };
        withOutfit(['hoed', 'strik']);
        const h = actor({ set: 'heidi', s: .9, cx: W + 140, face: -1, eyes: 'blij', outfit: ['feesthoed', 'strik'] });
        const gang = pets.map((n, i) => pet(n, i % 2 ? -1 : 1));
        // the bar: a table with bottles and glasses, and a speaker
        fx('ground', 0, (g) => piece(g, 'oudjaar_bar', cx + 210, FEET - 140, 190, 142, (g) => {
          const R = PX(g); R(cx + 220, FEET - 70, 170, 70, '#3a2a4a'); R(cx + 214, FEET - 76, 182, 8, '#d9b15a');
          for (let i = 0; i < 6; i++) { const x = cx + 230 + i * 26; R(x, FEET - 112 + (i % 2) * 8, 10, 36 - (i % 2) * 8, ['#2f7a3a', '#c8a03a', '#7a1f3a'][i % 3]); R(x + 3, FEET - 120 + (i % 2) * 8, 4, 8, '#222'); }
          R(cx + 160, FEET - 120, 46, 120, '#1e1e24'); g.fillStyle = '#444'; g.beginPath(); g.arc(cx + 183, FEET - 88, 15 + Math.max(0, Math.sin(cur.t * 12)) * 2, 0, 7); g.fill(); g.beginPath(); g.arc(cx + 183, FEET - 36, 10, 0, 7); g.fill();
        }));
        // bow ties for the animals (their best suit)
        // under the chin, whatever pose they are in (A.petAt follows the eye of each frame)
        const TIES = { wifi: [2.5, 6.5, '#111'], snoet: [2.5, 6.5, '#7a1530'], pippa: [2, 5.5, '#c0182c'], pebbels: [2, 5.5, '#1d3f8a'], dobby: [2.5, 6, '#c9a227'] };
        fx('front', 0, (g) => { if (!A.petAt) return; for (const a of gang) { if (a.alpha <= 0) continue; const T0 = TIES[a.pet] || [2.5, 6, '#111'], q = A.petAt(a, T0[0], T0[1]), u = q.u;
          g.save(); g.translate(q.x, q.y); g.rotate(q.r || 0); g.fillStyle = T0[2];
          g.beginPath(); g.moveTo(0, 0); g.lineTo(-2.6 * u, -1.6 * u); g.lineTo(-2.6 * u, 1.6 * u); g.closePath(); g.moveTo(0, 0); g.lineTo(2.6 * u, -1.6 * u); g.lineTo(2.6 * u, 1.6 * u); g.closePath(); g.fill();
          g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-2.2 * u, -1.2 * u, .8 * u, .8 * u); g.fillStyle = T0[2]; g.fillRect(-.8 * u, -.8 * u, 1.6 * u, 1.6 * u); g.restore(); } });
        // spotlights behind the party: beams sweeping the sky from behind the horizon
        fx('sky', 0, (g) => { g.save(); g.globalCompositeOperation = 'lighter'; const cols = ['255,80,160', '80,200,255', '255,220,90', '150,255,170'];
          for (let k = 0; k < 4; k++) { const bx = W * (.12 + k * .25), ang = Math.sin(cur.t * (.35 + k * .07) + k * 1.9) * .55 - Math.PI / 2, len = H * 1.1, wd = .07;
            const gr = g.createLinearGradient(bx, FEET - 60, bx + Math.cos(ang) * len, FEET - 60 + Math.sin(ang) * len); gr.addColorStop(0, `rgba(${cols[k]},.35)`); gr.addColorStop(1, `rgba(${cols[k]},0)`);
            g.fillStyle = gr; g.beginPath(); g.moveTo(bx, FEET - 60); g.lineTo(bx + Math.cos(ang - wd) * len, FEET - 60 + Math.sin(ang - wd) * len); g.lineTo(bx + Math.cos(ang + wd) * len, FEET - 60 + Math.sin(ang + wd) * len); g.closePath(); g.fill(); }
          g.restore(); });
        // Heidi, more and more drunk: swaying, cheeks red, eyes going round
        const sway = fx('back', 0, () => { const k = drunkNow(); if (!h.busy) { h.r = Math.sin(cur.t * 1.7) * .09 * k; } h.blush = k > .2; if (!h.busy && k > .7 && h.eyes !== 'dicht') h.eyes = Math.sin(cur.t * .3) > 0 ? 'spiraal' : 'blij'; });
        const spotsX = [cx - 300, cx - 200, cx - 90, cx + 60, cx + 130];
        yield* tabEnter([[h, cx + 40, 70]].concat(gang.map((a, i) => [a, spotsX[i], 80])), -170);
        gang.forEach(a => { a.face = rnd() < .5 ? 1 : -1; });
        function* rocket() {   // a pet sets off fireworks much too early
          const a = pick(gang); if (!a) return; const x = clamp(a.cx + (a.face > 0 ? 50 : -50), 60, W - 60);
          yield* actorTo(a, x - (a.face > 0 ? 30 : -30), 90); emote('sparks', 1, a);
          const R0 = { y: FEET - 10, on: 1 };
          fx('front', 2.5, (g) => { if (R0.on) { g.fillStyle = '#c0182c'; g.fillRect(x - 3, R0.y - 22, 6, 22); g.fillStyle = '#ffd23f'; g.fillRect(x - 1, R0.y, 2, 4 + rnd() * 6); } });
          yield* wait(1.2); a.face = -a.face; yield* actorTo(a, x + (a.face > 0 ? 120 : -120), 160);
          const vy = 520; let y = FEET - 10;
          yield* tween(.9, () => { y -= vy * st.dt; R0.y = y; });
          R0.on = 0; const col = pick(['#ff3d8b', '#3db8ff', '#ffd23f', '#7ee0a0', '#ffffff']);
          particles('screen', { until: cur.t + .1, emit: (ps) => { for (let k = 0; k < 60; k++) { const an = rnd() * 7, sp = 80 + rnd() * 160; ps.push(P({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, grav: 60, life: 1.4 + rnd() })); } },
            draw: (g, p, tt) => { g.globalAlpha = 1 - tt; g.fillStyle = col; g.fillRect(p.x, p.y, 3, 3); g.globalAlpha = 1; } });
          shout('BOEM!', x, y + 30, .8, col); yield* shiver(.3, 3);
          gang.forEach(b => { if (DOGS.includes(b.pet)) emote('!', 1.2, b); }); kam.eyes = 'groot'; emote('!?', 1.4); yield* wait(1.4); kam.eyes = '';
        }
        const midnight = { done: false };
        yield* tabLife(id, [
          function* () { for (let k = 0; k < 6; k++) { yield* par(hop(18, .35), ...gang.map(a => petJump(a, 12, .3)), (function* () { h.busy = 1; yield* tween(.35, p => { h.feet = FEET - Math.sin(p * Math.PI) * 14; }); h.busy = 0; })()); yield* wait(.15); } emote('notes', 2); },
          function* () { const a = pick(gang); if (!a) return; const x0 = a.cx; yield* actorTo(a, kx() + (a.cx < kx() ? -60 : 60), 80); a.face = a.cx < kx() ? 1 : -1; kam.face = -a.face;
            emote('sparks', 1.2); emote('heart', 1.4, a); yield* wait(1.6); yield* actorTo(a, x0, 70); },
          rocket,
          function* () {   // Heidi: hiccup, stagger, fall over, sing, hug Kamiel
            const k = drunkNow(); if (k < .15) { emote('notes', 2, h); yield* wait(2); return; }
            const r0 = rnd();
            if (r0 < .3) { emote('!', .6, h); h.busy = 1; yield* tween(.25, p => { h.feet = FEET - Math.sin(p * Math.PI) * 18; }); h.busy = 0; yield* wait(.8); emote('!', .6, h); }
            else if (r0 < .55) { const x0 = h.cx; for (let i = 0; i < 4; i++) yield* actorTo(h, x0 + (i % 2 ? 60 : -50) * k, 50); yield* actorTo(h, x0, 50); }
            else if (r0 < .72 && k > .5) { h.busy = 1; h.eyes = 'x'; yield* tween(.5, p => { h.r = -1.35 * ez(p); }); yield* wait(4); emote('zzz', 3, h); yield* wait(3); yield* tween(.8, p => { h.r = -1.35 * (1 - ez(p)); }); h.busy = 0; h.eyes = 'blij'; }
            else if (r0 < .86) { emote('notes', 3, h); h.mouth = .6; yield* wait(3); h.mouth = 0; }
            else { const x0 = h.cx; yield* actorTo(h, kx() + 70, 60); h.face = -1; emote('heart', 2, h); kam.eyes = 'groot'; emote('sweat', 2); yield* wait(2.2); kam.eyes = ''; yield* actorTo(h, x0, 60); }
          },
          rocket,
          function* () {   // a toast
            kam.head = .1; emote('sparks', 1.4); for (const a of gang) emote('heart', 1.2, a); yield* wait(1.6); kam.head = 0;
          },
          function* () { const a = pick(gang); if (a) yield* petFidget(a); },
          function* () {   // midnight
            const d = now0(); if (midnight.done || !(d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() < 10)) return; midnight.done = true;
            shout('GELUKKIG NIEUWJAAR!', W / 2, 140, 3, '#ffd23f');
            for (let k = 0; k < 4; k++) yield* par(hop(30, .4), ...gang.map(a => petJump(a, 20, .35)));
            emote('hearts', 3); gang.forEach(a => emote('hearts', 3, a)); emote('hearts', 3, h);
          },
        ]);
        stop(sway);
      },

      /* ----- The Scream (Munch), every Friday the 13th: Pippa screams on the bridge, Kamiel and Heidi stroll by, unbothered ----- */
      schreeuw: function* (id) {
        const pets = castOn(), cx = W / 2;
        const deckY = (x) => FEET + 36 - (x / W) * 150;   // the bridge rises from the front left to the back right
        const scale = (x) => 1.25 - .75 * (x / W);
        const S0 = { scream: 0 };
        fx('sky', 0, (g) => piece(g, 'schreeuw_lucht', 0, 0, W, FEET - 120, (g) => {   // the burning sky, in swirls
          const cols = ['#e2622b', '#f29a3a', '#d8402e', '#f2c24a', '#c9502e'], k = .45 + .25 * S0.scream;
          for (let i = 0; i < 9; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = k; g.beginPath(); const y0 = 20 + i * 34;
            g.moveTo(0, y0); for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, y0 + Math.sin(x * .012 + i + cur.t * (.4 + S0.scream)) * (16 + 10 * S0.scream)); g.lineTo(W, y0 + 40); for (let x = W; x >= 0; x -= 20) g.lineTo(x, y0 + 34 + Math.sin(x * .011 + i * 1.7 + cur.t * .5) * 14); g.closePath(); g.fill(); }
          g.globalAlpha = 1;
        }));
        // the bridge: planks in the ground layer, the railing in front
        fx('ground', 0, (g) => piece(g, 'schreeuw_brug', 0, FEET - 140, W, H - FEET + 140, (g) => {
          g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(0, deckY(0) - 10); g.lineTo(W, deckY(W) - 8); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
          g.strokeStyle = 'rgba(40,25,15,.5)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { const y = deckY(0) + i * 10; g.beginPath(); g.moveTo(0, y); g.lineTo(W, deckY(W) + i * 10 * .4); g.stroke(); }
        }));
        fx('front', 0, (g) => {
          g.strokeStyle = '#4a3020'; g.lineWidth = 7; const rail = (x) => deckY(x) - 95 * scale(x);
          g.beginPath(); g.moveTo(-10, rail(-10) + 60); for (let x = 0; x <= W; x += 30) g.lineTo(x, rail(x) + 60 - Math.min(60, x * .4)); g.stroke();
          g.lineWidth = 5; for (let x = 20; x < W; x += 70) { g.beginPath(); g.moveTo(x, deckY(x) + 30); g.lineTo(x, rail(x) + 60 - Math.min(60, x * .4)); g.stroke(); }
        });
        // Pippa in front, big; Kamiel and Heidi far back on the bridge
        const pip = pets.includes('pippa') ? 'pippa' : pets[0];
        const p = pip ? pet(pip, -1) : null;
        if (p) { p.s = 1.7; p.layer = 'front'; p.cx = -80; p.feet = deckY(W * .26) + 30; }
        const h = actor({ set: 'heidi', s: .5, cx: W + 90, face: -1, eyes: '', outfit: [] });
        const others = pets.filter(n => n !== pip).map(n => pet(n, 1));
        const glue = fx('back', 0, () => {   // everyone walks on the deck: further back = smaller
          kam.feet = deckY(kx()); kam.s = scale(kx()) * .62;
          h.feet = deckY(h.cx); h.s = scale(h.cx) * .55;
          for (const a of others) { a.feet = deckY(a.cx); a.s = PET[a.pet].s * scale(a.cx) * .9; }
        });
        // the scream: sound waves, the sky boils
        fx('front', 0, (g) => { if (!p || S0.scream <= .02) return; const n = A.petPoint(p, 'nose'); g.strokeStyle = `rgba(30,20,30,${.6 * S0.scream})`; g.lineWidth = 3;
          for (let k = 0; k < 4; k++) { const r = 20 + ((cur.t * 90 + k * 30) % 120); g.beginPath(); g.arc(n.x, n.y, r, -1, 1); g.stroke(); g.beginPath(); g.arc(n.x, n.y, r, Math.PI - 1, Math.PI + 1); g.stroke(); } });
        if (p) yield* actorTo(p, W * .26, 80);
        if (p) { p.face = 1; hold(p, 'sit'); }
        yield* par(walkTo(W * .32, 60), actorTo(h, W * .78, 50));
        let walkDir = -1;
        yield* tabLife(id, [
          function* () { if (!p) return; hold(p, 'stand'); yield* tween(.4, q => { S0.scream = q; p.sq = 1 + .15 * q; p.sx = 1 - .1 * q; }); emote('!', 1.5, p); yield* wait(2.4);
            yield* tween(1.2, q => { S0.scream = 1 - q; p.sq = 1.15 - .15 * q; p.sx = .9 + .1 * q; }); hold(p, 'sit'); },
          function* () {   // the strollers: a little walk along the bridge, side by side, without looking
            const a = clamp(kam.x + walkDir * (120 + rnd() * 150), -W * .05, W * .45), hx = clamp(h.cx + walkDir * (120 + rnd() * 150), W * .5, W * .97);
            yield* par(walkTo(a, 30), actorTo(h, hx, 28)); if (rnd() < .5) walkDir = -walkDir; emote('dots', 1.4); emote('dots', 1.4, h);
          },
          function* () { if (!others.length) return; const a = pick(others); if (a.alpha <= 0 || a.cx > W) { a.cx = W + 60; a.alpha = 1; }
            yield* actorTo(a, W * (.45 + rnd() * .5), PET[a.pet].run * .7); yield* wait(1); if (rnd() < .4) yield* actorTo(a, W + 80, PET[a.pet].run); },
          function* () { if (!p) return; p.face = -p.face; yield* wait(1.5); p.face = 1; emote('sweat', 1.5, p); },
          function* () { kam.eyes = 'dicht'; h.eyes = 'dicht'; yield* wait(2); kam.eyes = ''; h.eyes = ''; },
          function* () { if (!p) return; yield* tween(1, q => { S0.scream = .5 * Math.sin(q * Math.PI); }); S0.scream = 0; },
        ]);
        stop(glue);
      },

      /* ----- The Creation of Adam (Michelangelo), 1 April: Kamiel reclines, Heidi floats in her red cloak, their hooves almost touch (never quite) ----- */
      adam: function* (id) {
        const pets = castOn(), cx = W / 2, HX = W * .74, HY = FEET - 150;
        const G = { gap: 46, pull: 0, cloud: 0 };
        // the green hill for Adam, in front
        fx('front', 0, (g) => piece(g, 'adam_heuvel', 0, FEET - 110, W * .46, H - FEET + 110, (g) => {
          g.fillStyle = '#5d7a3a'; g.beginPath(); g.moveTo(0, FEET - 60); g.quadraticCurveTo(W * .2, FEET - 140, W * .44, FEET + 10); g.lineTo(W * .44, H); g.lineTo(0, H); g.closePath(); g.fill();
          g.fillStyle = 'rgba(40,60,20,.35)'; g.beginPath(); g.moveTo(0, FEET - 30); g.quadraticCurveTo(W * .2, FEET - 100, W * .44, FEET + 30); g.lineTo(0, H); g.closePath(); g.fill();
        }));
        // the red cloak (the "brain") with Heidi and the cherubs in it
        fx('ground', 0, (g) => piece(g, 'adam_mantel', HX - 190, HY - 170, 400, 260, (g) => {
          const y = HY + Math.sin(cur.t * .7) * 6;
          g.fillStyle = '#b8473a'; g.beginPath(); g.moveTo(HX - 170, y - 10); g.bezierCurveTo(HX - 160, y - 170, HX + 150, y - 190, HX + 200, y - 40); g.bezierCurveTo(HX + 220, y + 60, HX - 60, y + 90, HX - 170, y - 10); g.fill();
          g.fillStyle = '#d0685a'; g.beginPath(); g.moveTo(HX - 150, y - 14); g.bezierCurveTo(HX - 130, y - 140, HX + 130, y - 160, HX + 180, y - 40); g.bezierCurveTo(HX + 120, y - 90, HX - 80, y - 100, HX - 150, y - 14); g.fill();
          g.strokeStyle = '#4f7a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(HX + 180, y + 10); g.bezierCurveTo(HX + 230, y + 40, HX + 260, y + 10, HX + 300, y + 40); g.stroke();
        }));
        withOutfit([]); kam.outfit = [];
        const h = actor({ set: 'heidi', s: .62, cx: W + 120, feet: FEET, face: -1, eyes: '', outfit: [] });
        const cher = pets.filter(n => !DOGS.includes(n)).slice(0, 3).map(n => pet(n, 1));
        const dogs = pets.filter(n => DOGS.includes(n)).map(n => pet(n, -1));
        // their arms, reaching for each other
        const arm = (g, from, to, col, hoof) => { g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(from.x, from.y);
          g.quadraticCurveTo((from.x + to.x) / 2, Math.min(from.y, to.y) - 16, to.x, to.y); g.stroke(); g.fillStyle = hoof; g.fillRect(to.x - 6, to.y - 6, 12, 12); };
        let placed = false;
        fx('front', 0, (g) => { if (!placed) return;
          const mx = cx + 10, my = FEET - 205, gap = G.gap + G.pull * 90;
          arm(g, kp(300, 700), { x: mx - gap / 2, y: my }, '#8a5a30', '#3a2414');
          arm(g, A.llamaPoint(h, 300, 700), { x: mx + gap / 2, y: my - 4 }, '#f1ede4', '#7a7066');
          if (gap < 22) { g.fillStyle = `rgba(255,250,200,${.6 + .4 * Math.sin(cur.t * 9)})`; g.fillRect(mx - 2, my - 4, 4, 4); }
        });
        yield* par(walkTo(-W / 2 + W * .2, 110), actorTo(h, HX, 110), ...cher.map((a, i) => actorTo(a, HX - 60 + i * 70, 130)), ...dogs.map((a, i) => actorTo(a, W * .42 + i * 50, 130)));
        // into the painting: Kamiel reclines on the hill, Heidi floats leaning towards him, the cherubs around her
        kam.face = 1; yield* tween(1.5, q => { kam.r = -.42 * ez(q); kam.feet = FEET - 40 * ez(q); });
        h.face = -1; yield* tween(1.5, q => { h.feet = FEET - (FEET - HY) * ez(q); h.r = -.28 * ez(q); });
        cher.forEach((a, i) => { a.feet = HY - 40 - (i % 2) * 50; a.face = -1; a.layer = 'back'; hold(a, a.pet === 'dobby' ? 'up' : 'sit'); });
        dogs.forEach(a => { a.face = 1; hold(a, 'sit'); });
        placed = true;
        const breathe = fx('back', 0, () => { h.feet = HY + Math.sin(cur.t * .7) * 6; cher.forEach((a, i) => { a.lift = 4 + Math.sin(cur.t * 2 + i) * 4; }); });
        yield* tabLife(id, [
          function* () { yield* tween(5, q => { G.gap = 46 - 34 * Math.sin(q * Math.PI); }); },   // almost…
          function* () {   // April fool: just before touching, she pulls her hoof back
            yield* tween(2, q => { G.gap = 46 - 36 * q; }); yield* wait(.4); yield* tween(.25, q => { G.pull = q; }); emote('!?', 1.5); kam.eyes = 'groot';
            shout('1 APRIL!', HX - 40, HY - 200, 1.6, '#ffd23f'); cher.forEach(a => emote('notes', 1.6, a)); h.eyes = 'blij'; yield* wait(2);
            yield* tween(1.5, q => { G.pull = 1 - q; G.gap = 10 + 36 * q; }); kam.eyes = ''; h.eyes = '';
          },
          function* () { const a = pick(cher); if (!a) return; hold(a, null); yield* petJump(a, 20, .4); hold(a, a.pet === 'dobby' ? 'up' : 'sit'); emote('heart', 1.2, a); },
          function* () { kam.eyes = 'dicht'; kam.mouth = .6; yield* wait(1.5); kam.mouth = 0; emote('zzz', 3); yield* wait(3); kam.eyes = ''; },
          function* () { const d = pick(dogs); if (!d) return; hold(d, null); for (let k = 0; k < 3; k++) { yield* petJump(d, 12, .25); emote('burst', .4, d); } hold(d, 'sit'); },
          function* () { h.eyes = 'vies'; yield* wait(2); h.eyes = ''; },
        ]);
        stop(breathe);
      },
    };

    /* ---------- the housemates ---------- */
    const PET = { wifi: { s: 1, run: 95 }, snoet: { s: .85, run: 150 }, pippa: { s: 1, run: 60 }, pebbels: { s: 1.03, run: 45 }, dobby: { s: .95, run: 60 } };
    const DOGS = ['wifi', 'snoet'], CATS2 = ['pippa', 'pebbels'];
    function pet(name, side) {
      return actor({ pet: name, s: PET[name].s, cx: W / 2 + side * (W / 2 + 70), feet: FEET, face: -side, rate: 9, lift: 0 });
    }
    const hold = (a, pose) => { a.lockPose = !!pose; a.pose = pose || 'stand'; };
    function* petTo(a, x, speed) { yield* actorTo(a, x, speed); a.rate = 9; }
    function* petJump(a, height, secs, toX) {
      const x0 = a.cx; hold(a, 'jump');
      yield* tween(secs || .5, p => { a.lift = Math.sin(p * Math.PI) * height; if (toX !== undefined) a.cx = lerp(x0, toX, p); });
      a.lift = 0; hold(a, null);
    }
    function* petLeave(a, side, speed) {
      if (a.stay) { a.stay = false; yield* settle(a); return; }   // it stays a while: see the residents
      yield* petTo(a, W / 2 + side * (W / 2 + 90), speed); a.alpha = 0;
    }
    const back = (fx) => kp(fx, 470);   // a spot on Kamiel's back
    function ballFx(ball) {
      return fx('front', 0, (g) => { if (!ball.on) return; const x = ball.x, y = ball.y; g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x, FEET + 2, 6, 2, 0, 0, 7); g.fill();
        g.fillStyle = '#e2343a'; g.fillRect(x - 5, y - 10, 10, 10); g.fillStyle = '#ff8a8a'; g.fillRect(x - 3, y - 8, 3, 3); g.fillStyle = '#ffd23f'; g.fillRect(x - 5, y - 6, 10, 2); });
    }

    // Wifi: playful, and keeps insisting until Kamiel plays along
    function* wifi(a, side) {
      const ball = { on: true, x: 0, y: 0 }; let held = true;
      const f = fx('front', 0, () => { if (held) { const n = A.petPoint(a, 'nose'); ball.x = n.x; ball.y = n.y + 6; } });
      ballFx(ball);
      yield* petTo(a, kx() + side * 120, PET.wifi.run); a.face = -side; kam.face = side;
      held = false; ball.y = FEET - 1;
      for (let k = 0; k < 3; k++) { hold(a, 'down'); yield* wait(.45); hold(a, null); yield* petJump(a, 14, .3); emote('burst', .5, a); yield* wait(.3); }
      kam.face = -side; emote('dots', 2.2); yield* wait(2.2);
      // insisting: pushes the ball closer and bounces around him
      held = true; yield* petTo(a, kx() + side * 70, 70); a.face = -side; held = false; ball.y = FEET - 1;
      a.layer = 'front';
      yield* petJump(a, 30, .5, kx() - side * 70); a.face = side; emote('burst', .5, a);
      yield* petJump(a, 30, .5, kx() + side * 70); a.face = -side; emote('burst', .5, a);
      a.layer = 'back';
      kam.face = side; kam.eyes = 'blij'; kam.head = .15; yield* wait(.4); kam.head = 0;
      // Kamiel gives the ball a push; off she goes
      const bx0 = ball.x, bx1 = ball.x + side * 700;
      yield* par((function* () { yield* tween(1.4, p => { ball.x = lerp(bx0, bx1, p); ball.y = FEET - 1 - Math.abs(Math.sin(p * 9)) * 40 * (1 - p); }); })(),
                 (function* () { yield* wait(.2); yield* petTo(a, W / 2 + side * (W / 2 + 80), PET.wifi.run * 1.8); })());
      ball.on = false; yield* wait(1.5);
      ball.on = true; held = true; yield* petTo(a, kx() + side * 90, PET.wifi.run * 1.4); a.face = -side; held = false; ball.y = FEET - 1;
      emote('heart', 2, a); emote('hearts', 2.5);
      for (let k = 0; k < 2; k++) yield* petJump(a, 22, .35);
      held = true; yield* wait(.6); kam.eyes = '';
      yield* petLeave(a, side, PET.wifi.run); stop(f); ball.on = false;
    }
    // Snoet: a small tornado. Over and on everything and everyone, licks and cuddles.
    function* snoet(a, side) {
      a.rate = 16;
      for (let k = 0; k < 2; k++) { a.layer = k ? 'back' : 'front'; yield* petTo(a, kx() - side * 160, PET.snoet.run); yield* petTo(a, kx() + side * 160, PET.snoet.run); }
      kam.face = side; kam.eyes = 'groot'; emote('!', 1.2);
      // up onto Kamiel's back, along to his head, and lick
      a.layer = 'front'; const b0 = back(side > 0 ? 740 : 300);
      yield* petJump(a, 0, .01); hold(a, 'jump');
      yield* tween(.5, p => { a.cx = lerp(a.cx, b0.x, p); a.feet = lerp(FEET, b0.y, p) - Math.sin(p * Math.PI) * 40; });
      hold(a, null); a.face = -kface();
      yield* tween(1.2, p => { const bb = back(lerp(700, 330, p)); a.cx = bb.x; a.feet = bb.y; a.pose = 'walk'; a.wt += st.dt * 14; });
      a.pose = 'stand'; kam.eyes = 'dicht'; kam.blush = true; emote('hearts', 3, a);
      yield* tween(2.5, p => { a.sx = 1 + Math.sin(p * 40) * .05; }); a.sx = 1;
      // and off again, onto something on the ground if there's something
      const gh = groundHits().filter(h => h.w < 200);
      const t = gh.length ? pick(gh) : null;
      hold(a, 'jump'); const x0 = a.cx, y0 = a.feet, tx = t ? t.x + t.w / 2 : kx() - side * 200, ty = t ? t.y + t.h * .12 : FEET;
      yield* tween(.6, p => { a.cx = lerp(x0, tx, p); a.feet = lerp(y0, ty, p) - Math.sin(p * Math.PI) * 50; }); hold(a, null);
      kam.eyes = 'blij'; kam.blush = false;
      for (let k = 0; k < 4; k++) { a.face = -a.face; yield* wait(.25); }
      if (t) { hold(a, 'jump'); const x1 = a.cx, y1 = a.feet; yield* tween(.45, p => { a.cx = x1 + side * 40 * p; a.feet = lerp(y1, FEET, p) - Math.sin(p * Math.PI) * 30; }); hold(a, null); }
      // cuddles against his leg
      yield* petTo(a, kx() + side * 50, PET.snoet.run); a.face = -side; a.layer = 'front';
      emote('hearts', 2.5, a); kam.eyes = 'blij'; emote('heart', 2);
      yield* tween(2.2, p => { a.sx = 1 + Math.sin(p * 30) * .04; }); a.sx = 1;
      kam.eyes = ''; yield* petLeave(a, side, PET.snoet.run);
    }
    // Pippa: very sure of herself; sometimes ready to fight, sometimes suddenly scared
    function* pippa(a, side) {
      a.rate = 6;
      yield* petTo(a, kx() + side * 140, PET.pippa.run); a.face = -side; a.layer = 'front';
      hold(a, 'down'); yield* wait(2.5); hold(a, 'blink'); yield* wait(.5); hold(a, 'down'); yield* wait(1.5); hold(a, null);
      const mood = pick(['boos', 'bang', 'baas']);
      if (mood === 'boos') {
        kam.face = side; yield* walkTo(side * 45, 35); kam.face = side;
        yield* petJump(a, 8, .2); a.sq = 1.12; a.sx = .92; emote('angry', 2, a); emote('burst', .6, a);
        kam.eyes = 'groot'; emote('sweat', 2.5); yield* walkTo(-side * 60, 120); kam.face = side; yield* wait(1.2);
        a.sq = 1; a.sx = 1; yield* wait(1); emote('dots', 1.5, a);
        yield* petLeave(a, side, PET.pippa.run); kam.eyes = ''; yield* walkTo(0, 50);
      } else if (mood === 'bang') {
        const bx = W / 2 + (rnd() - .5) * 500;
        fx('screen', .5, (g, age) => { sprC(g, SP.burst, bx, FEET - 60, 4 + age * 6); });
        a.sx = 1.18; a.sq = 1.08; a.eyes = 'groot';
        yield* petJump(a, 70, .55); kam.eyes = 'groot'; emote('!?', 1.6);
        a.layer = 'back'; a.rate = 18; yield* petTo(a, W / 2 + side * (W / 2 + 60), 260);
        yield* wait(1.5); a.sx = 1; a.sq = 1; a.eyes = '';
        yield* petTo(a, W / 2 + side * (W / 2 - 40), 30); a.face = -side; yield* wait(2.5); kam.eyes = ''; emote('?', 1.5);
        yield* petLeave(a, side, 40);
      } else {   // she's the boss: lies down right in front of him and stays
        yield* petTo(a, kx() + side * 20, 40); a.face = -side; hold(a, 'down');
        kam.eyes = 'triest'; yield* wait(3); kam.face = -side; yield* wait(1.5); kam.face = side; emote('dots', 2.5); yield* wait(4);
        hold(a, 'blink'); yield* wait(.6); hold(a, 'down'); yield* wait(2); hold(a, null); kam.eyes = '';
        yield* petLeave(a, -side, PET.pippa.run);
      }
    }
    // Pebbels: calmer, curious and on her own; sometimes startled by random things
    function* pebbels(a, side) {
      a.rate = 5;
      const gh = groundHits(), t = gh.length ? gh.sort((p, q) => Math.abs(p.x - W / 2) - Math.abs(q.x - W / 2))[0] : null;
      const tx = t ? t.x + t.w / 2 + (t.x + t.w / 2 > W / 2 ? -1 : 1) * (t.w / 2 + 30) : kx() + side * 170;
      yield* petTo(a, tx, PET.pebbels.run); if (t) a.face = t.x + t.w / 2 > a.cx ? 1 : -1;
      hold(a, 'down'); emote('?', 2, a); yield* wait(2.5); hold(a, null); yield* wait(.8);
      // something startles her
      const lx = a.cx + a.face * 90; let leafY = 120, leafOn = true;
      const leaf = fx('front', 0, (g) => { if (!leafOn) return; g.fillStyle = '#d98a2b'; g.fillRect(lx + Math.sin(cur.t * 3) * 16 - 4, leafY, 8, 5); g.fillStyle = '#9a5a1a'; g.fillRect(lx + Math.sin(cur.t * 3) * 16 - 1, leafY + 1, 2, 3); });
      yield* tween(3, p => { leafY = lerp(120, FEET - 6, p); });
      a.eyes = 'groot'; a.sx = 1.12; yield* petJump(a, 45, .45, a.cx - a.face * 60); hold(a, 'down'); yield* wait(2); a.sx = 1; a.eyes = '';
      // ... then, carefully, a closer look
      hold(a, null); yield* petTo(a, lx - a.face * 30, 16); hold(a, 'down'); emote('?', 1.5, a); yield* wait(2); hold(a, null);
      leafOn = false; stop(leaf); emote('heart', 1.5, a); yield* wait(1);
      if (rnd() < .5) { hold(a, 'down'); emote('zzz', 6, a); yield* wait(6); hold(a, null); }
      yield* petLeave(a, a.cx > W / 2 ? 1 : -1, PET.pebbels.run);
    }
    // Dobby: a quiet rabbit; nibbles, freezes, thumps, and does a happy jump now and then
    function* dobby(a, side) {
      a.rate = 7;
      yield* petTo(a, kx() + side * 150, PET.dobby.run); a.face = -side;
      const nib = particles('front', { until: cur.t + 5, emit: (ps) => { if (rnd() < .15) { const n = A.petPoint(a, 'nose'); ps.push(P({ x: n.x, y: FEET - 2, vx: (rnd() - .5) * 30, vy: -30, grav: 120, life: .6 })); } },
        draw: (g, p, k) => { g.fillStyle = `rgba(90,170,60,${1 - k})`; g.fillRect(p.x, p.y, 3, 2); } });
      hold(a, 'down'); yield* tween(5, p => { a.sq = 1 + Math.sin(p * 60) * .02; }); a.sq = 1; hold(a, null); stop(nib);
      const what = pick(['binky', 'stamp', 'flop']);
      if (what === 'binky') {   // the happy jump with a twist
        kam.face = side; for (let k = 0; k < 2; k++) { hold(a, 'jump'); yield* tween(.6, p => { a.lift = Math.sin(p * Math.PI) * 55; a.r = Math.sin(p * Math.PI * 2) * .4; if (p > .5) a.face = side; }); a.lift = 0; a.r = 0; hold(a, null); a.face = -side; yield* wait(.5); }
        emote('hearts', 2, a); kam.eyes = 'blij'; yield* wait(2);
      } else if (what === 'stamp') {   // freezes, then thumps the ground
        a.eyes = 'groot'; yield* wait(2.5);
        const v = view({}); for (let k = 0; k < 2; k++) { a.sq = .9; yield* tween(.2, () => shake(v, 4)); a.sq = 1; yield* wait(.3); } cur.post = null;
        kam.eyes = 'groot'; emote('!', 1.5); yield* wait(2); a.eyes = ''; kam.eyes = '';
      } else {   // flops over for a nap
        hold(a, 'down'); a.r = side * .2; emote('zzz', 7, a); yield* wait(7); a.r = 0; hold(a, null);
      }
      kam.eyes = ''; yield* petLeave(a, side, PET.dobby.run);
    }
    // a second housemate comes along now and then
    function* buddy(b, lead, side) {
      yield* wait(2 + rnd() * 3);
      yield* petTo(b, (lead.cx + W / 2) / 2 - side * 120, PET[b.pet].run);
      b.face = lead.cx > b.cx ? 1 : -1;
      if (CATS2.includes(b.pet) && DOGS.includes(lead.pet) && rnd() < .7) {   // a cat and a dog: not always friends
        b.sq = 1.1; emote('angry', 2, b); yield* wait(1.5); b.sq = 1;
        yield* petTo(b, W / 2 - side * (W / 2 + 90), PET[b.pet].run * 2.5);
      } else if (DOGS.includes(b.pet) && DOGS.includes(lead.pet)) {   // two dogs: a chase
        for (let k = 0; k < 2; k++) { yield* petTo(b, W / 2 + (k % 2 ? -1 : 1) * 260, PET[b.pet].run * 1.5); }
        emote('hearts', 1.5, b); yield* petTo(b, W / 2 - side * (W / 2 + 90), PET[b.pet].run);
      } else {   // a sniff and a hello
        hold(b, 'down'); emote('heart', 1.5, b); yield* wait(2); hold(b, null); yield* wait(2 + rnd() * 4);
        yield* petTo(b, W / 2 - side * (W / 2 + 90), PET[b.pet].run);
      }
      b.alpha = 0;
    }
    function* petVisit(name) {
      const r0 = isRes(name);
      if (r0 && onScreen(r0) && !r0.busy) { yield* greetRun(r0); return; }   // it was lying here already
      if (r0 && !r0.busy) { r0.gone = true; residents.splice(residents.indexOf(r0), 1); }   // it got up somewhere else and comes over
      const side = rnd() < .5 ? -1 : 1, a = pet(name, side);
      a.stay = residents.length < MAXRES && rnd() * 100 < (cfg.pets_stay === undefined ? 35 : +cfg.pets_stay);
      const runs = { wifi, snoet, pippa, pebbels, dobby };
      const others = PETS.filter(p => p !== name && !(cfg.off || []).includes(p));
      const together = rnd() * 100 < (cfg.pets_together === undefined ? 25 : +cfg.pets_together) && others.length;
      kam.face = side;
      if (together) { const b = pet(pick(others), -side); yield* par(runs[name](a, side), buddy(b, a, -side)); }
      else yield* runs[name](a, side);
      kam.eyes = ''; kam.blush = false;
    }


    /* ---------- housemates that stay a while ----------
       A resident belongs to a spot in the world (wx), not to an event: it keeps lying there when Kamiel walks on,
       it is sometimes already there when he arrives, it looks at him and comes to say hello.
       Each one runs its own little life (a generator), with moves that suit that animal. */
    const residents = [];
    const MAXRES = 3;
    const wrapD = (d) => { const P = A.PW; return ((d + P / 2) % P + P) % P - P / 2; };
    const scrX = (wx) => W / 2 + wrapD(wx - A.cam());
    const worldX = (sx) => A.cam() + sx - W / 2;
    const onScreen = (a) => a.cx > -50 && a.cx < W + 50;
    const isRes = (name) => residents.find(r => r.pet === name);
    const depthS = (feet) => 1 + (feet - FEET) / 320;
    const LIE = (a) => a.pet === 'dobby' ? 'lie' : 'lie';
    const SIT = (a) => a.pet === 'dobby' ? 'up' : 'sit';
    const DOGLIKE = (a) => DOGS.includes(a.pet);
    const NAMES = { wifi: 'Wifi', snoet: 'Snoet', pippa: 'Pippa', pebbels: 'Pebbels', dobby: 'Dobby' };
    const lg = (text) => { if (A.log) A.log('dier', text); };
    const toward = (a, sx) => { a.face = sx > a.cx ? 1 : -1; };
    const noseDown = (a, amt) => amt * (a.face > 0 ? 1 : -1);
    function resetPose(a) { a.r = 0; a.sq = 1; a.sx = 1; a.lift = 0; a.eyes = ''; }
    function makeResident(name, wx, feet, o) {
      const a = Object.assign({ pet: name, s: PET[name].s * depthS(feet), wx, cx: scrX(wx), feet, face: rnd() < .5 ? -1 : 1, pose: 'lie', lockPose: true,
        wt: 0, rate: 9, r: 0, sq: 1, sx: 1, lift: 0, alpha: 1, eyes: '', home: wx, place: A.placeAt(wx),
        until: Date.now() + Math.max(5, +(cfg.pets_stay_min || 45)) * 60000 * (.7 + rnd() * .6) }, o || {});
      if (name === 'wifi') a.ball = { wx: wx + (a.face > 0 ? 1 : -1) * 42, h: 0, vx: 0, vh: 0, moving: false, held: false };   // her ball lies in front of her
      a.brain = life(a);
      residents.push(a); return a;
    }
    /* Wifi's ball: swipe it on the tablet and she goes after it */
    function ballStep(a, dt) {
      const b = a.ball; if (!b) return;
      if (b.held) { const n = A.petPoint(a, 'nose'); b.wx = worldX(n.x); b.h = Math.max(0, a.feet - n.y - 4); return; }
      if (!b.moving) return;
      b.vh -= 900 * dt; b.h += b.vh * dt; b.wx += b.vx * dt;
      const [l, r] = area(a);
      if (b.wx < l - 120 || b.wx > r + 120) { b.wx = clamp(b.wx, l - 120, r + 120); b.vx = -b.vx * .5; }
      if (b.h <= 0) { b.h = 0; if (Math.abs(b.vh) > 80) { b.vh = -b.vh * .45; b.vx *= .75; } else { b.vh = 0; b.vx *= Math.pow(.15, dt); } }
      if (b.h === 0 && b.vh === 0 && Math.abs(b.vx) < 6) { b.vx = 0; b.moving = false; }
    }
    function drawBall(g, a) {
      const b = a.ball; if (!b || a.alpha <= 0) return;
      const x = scrX(b.wx), y = a.feet - 1 - b.h; if (x < -30 || x > W + 30) return;
      const k = Math.max(.3, 1 - b.h / 200);
      g.fillStyle = `rgba(0,0,0,${.2 * k})`; g.beginPath(); g.ellipse(x, a.feet + 1, 7 * k, 2.2 * k, 0, 0, 7); g.fill();
      g.fillStyle = '#e2343a'; g.fillRect(x - 6, y - 12, 12, 12); g.fillStyle = '#ff8a8a'; g.fillRect(x - 4, y - 10, 3, 3); g.fillStyle = '#ffd23f'; g.fillRect(x - 6, y - 7, 12, 2);
    }
    function throwBall(p0, p1, secs) {
      for (const a of residents) {
        const b = a.ball; if (!b || b.held || a.busy || !onScreen(a)) continue;
        const bx = scrX(b.wx), by = a.feet - 7 - b.h;
        if (Math.hypot(p0.x - bx, p0.y - by) > 48) continue;
        const dt = Math.max(.06, secs), dx = p1.x - p0.x, dy = p1.y - p0.y;
        if (Math.hypot(dx, dy) < 12) { b.vx = (rnd() < .5 ? -1 : 1) * (160 + rnd() * 120); b.vh = 280; }   // a tap: a little toss
        else { b.vx = clamp(dx / dt, -950, 950); b.vh = clamp(-dy / dt, 120, 750); }
        b.moving = true;
        a.brain = fetchBall(a);
        return true;
      }
      return false;
    }
    function* fetchBall(a, inner) {
      resetPose(a); const b = a.ball;
      if (a.pose === 'sleep' || a.pose === 'lie') { a.eyes = 'groot'; emote('!', 1, a); hold(a, 'stand'); yield* wait(.35); a.eyes = ''; }
      if (Math.abs(b.vx) > 500 && onScreen(a)) emote('burst', .6, a);
      // chase it, as long as it moves
      for (let t = 0; t < 20; t++) {
        let n = 0;
        while ((b.moving || Math.abs(wrapD(b.wx - a.wx)) > 16) && n < 600) {
          const d = wrapD(b.wx - a.wx), sp = PET.wifi.run * 1.6;
          a.face = d > 0 ? 1 : -1; a.pose = 'walk'; a.lockPose = true; a.rate = 14;
          a.wx += Math.sign(d) * Math.min(Math.abs(d) - 14 > 0 ? Math.abs(d) - 14 : 0, sp * st.dt);
          if (b.h > 25 && Math.abs(d) < 40 && a.lift === 0 && rnd() < .05) yield* rJump(a, 30, .35);   // jumps for it in the air
          n++; yield;
          if (!b.moving && Math.abs(d) <= 16) break;
        }
        if (!b.moving) break;
      }
      hold(a, 'down'); yield* wait(.35); b.held = true; hold(a, null);
      if (onScreen(a)) emote('heart', 1.4, a);
      // proud trot back to her spot, and the ball goes down in front of her again
      yield* rTo(a, clampArea(a, a.home), PET.wifi.run * .9);
      a.face = rnd() < .5 ? -1 : 1; hold(a, 'sit'); yield* wait(.6);
      b.held = false; b.h = 0; b.wx = a.wx + (a.face > 0 ? 1 : -1) * 42;
      emote('hearts', 1.6, a); yield* wait(2.5);
      yield* lieDown(a);
      if (!inner) yield* life(a);
    }
    // walking and jumping for residents happen in world coordinates, so they stay put when the camera moves
    function* rTo(a, wx, speed) {
      const d = wrapD(wx - a.wx) > 0 ? 1 : -1; a.face = d; hold(a, 'walk'); a.rate = 6 * Math.max(.7, speed / 60);
      let left = Math.abs(wrapD(wx - a.wx));
      while (left > 0) { const step = Math.min(left, speed * st.dt); a.wx += d * step; left -= step; yield; }
      hold(a, null); a.rate = 9;
    }
    function* rJump(a, height, secs, dwx) {
      const x0 = a.wx; hold(a, 'jump');
      yield* tween(secs || .45, p => { a.lift = Math.sin(p * Math.PI) * height; if (dwx) a.wx = x0 + dwx * p; });
      a.lift = 0; hold(a, null);
    }
    const area = (a) => { const c0 = A.placeCenter(a.place), c = a.wx - wrapD(a.wx - c0); return [c - A.PLACE / 2 + 70, c + A.PLACE / 2 - 70]; };
    const clampArea = (a, wx) => { const [l, r] = area(a); return clamp(wx, l, r); };
    function* lieDown(a) {
      if (DOGLIKE(a)) {   // dogs turn around once or twice before they lie down
        for (let k = 0; k < 2 + Math.floor(rnd() * 2); k++) { a.face = -a.face; yield* rJump(a, 4, .22); }
      } else if (a.pet !== 'dobby') { hold(a, 'down'); yield* wait(.6); }
      hold(a, LIE(a));
    }
    function* getUp(a) {
      if (a.pose === 'sleep') { hold(a, LIE(a)); yield* wait(.5); }
      hold(a, 'stand');
      if (a.pet !== 'dobby') {   // a good stretch: front down, bottom up
        hold(a, 'down'); yield* tween(.5, p => { a.r = noseDown(a, .16 * p); }); yield* wait(.8);
        yield* tween(.4, p => { a.r = noseDown(a, .16 * (1 - p)); }); a.r = 0;
      }
      hold(a, null);
    }

    /* the common things everyone does */
    function* doze(a) {
      hold(a, 'sleep'); const n = 12 + rnd() * 25, z = onScreen(a) ? emote('zzz', n, a) : null;
      yield* tween(n, p => { a.sq = 1 + Math.sin(p * n * 1.6) * .025; });
      a.sq = 1; stop(z);
    }
    function* rest(a) {
      hold(a, LIE(a));
      for (let k = 0, n = 3 + Math.floor(rnd() * 4); k < n; k++) {
        yield* wait(2 + rnd() * 4);
        if (rnd() < .4) a.face = -a.face;
        else { hold(a, 'sleep'); yield* wait(.15); hold(a, LIE(a)); }   // a slow blink
      }
    }
    function* sitUp(a) {
      if (a.pose === 'sleep' || a.pose === 'lie') { hold(a, LIE(a)); yield* wait(.4); }
      hold(a, SIT(a)); toward(a, kx());
      if (rnd() < .4 && onScreen(a)) emote(pick(['?', 'heart', 'dots']), 1.6, a);
      yield* wait(3 + rnd() * 5);
      if (rnd() < .5) { a.face = -a.face; yield* wait(1.5 + rnd() * 2); }
    }
    function* shift(a) {
      yield* getUp(a);
      const to = clampArea(a, a.wx + (rnd() < .5 ? -1 : 1) * (40 + rnd() * 110));
      yield* rTo(a, to, PET[a.pet].run * .45);
      yield* lieDown(a);
    }

    /* what makes each of them themselves */
    function* wifiDig(a) {
      yield* getUp(a); hold(a, 'down');
      const dirt = rParts((ps) => { if (rnd() < .5) ps.push(P({ x: a.cx + (a.face > 0 ? -16 : 16), y: a.feet - 3, vx: (a.face > 0 ? -1 : 1) * (40 + rnd() * 60), vy: -60 - rnd() * 60, grav: 300, life: .7 })); },
        (g, p, t) => { g.fillStyle = `rgba(110,80,50,${1 - t})`; g.fillRect(p.x, p.y, 4, 4); });
      yield* tween(3.5, p => { a.lift = Math.abs(Math.sin(p * 40)) * 2; });
      stop(dirt); a.lift = 0; if (onScreen(a)) emote('sparks', 1.4, a);
      hold(a, 'sit'); yield* wait(2); yield* lieDown(a);
    }
    function* wifiToy(a) {
      if (a.ball && !a.ball.held) {   // plays with her own ball: a nudge with the nose, and after it
        yield* getUp(a); a.ball.vx = (a.face > 0 ? 1 : -1) * (120 + rnd() * 160); a.ball.vh = 160 + rnd() * 120; a.ball.moving = true;
        return yield* fetchBall(a, true);
      }
      yield* getUp(a);
      const ball = { on: true, x: a.cx, y: a.feet - 1 }; let off = 0;
      const f = ballFx(ball);
      for (let k = 0; k < 3; k++) {
        const t0x = a.wx + (rnd() < .5 ? -1 : 1) * (50 + rnd() * 60), to = clampArea(a, t0x);
        yield* tween(.6, p => { off = wrapD(to - a.wx) * p; ball.x = a.cx + off; ball.y = a.feet - 1 - Math.sin(p * Math.PI) * 30; });
        yield* rTo(a, to - (to > a.wx ? 14 : -14), PET.wifi.run); hold(a, 'down'); yield* wait(.4); hold(a, null);
        ball.x = a.cx + (a.face > 0 ? 14 : -14);
      }
      if (onScreen(a)) emote('heart', 1.4, a);
      yield* lieDown(a); yield* wait(4); stop(f);
    }
    function* wifiBeg(a) {
      if (!onScreen(a)) return yield* rest(a);
      if (a.pose !== 'sit') yield* getUp(a);
      hold(a, 'sit'); toward(a, kx());
      for (let k = 0; k < 3; k++) { yield* wait(.8); yield* rJump(a, 10, .3); hold(a, 'sit'); }
      emote('hearts', 2, a); yield* wait(2.5);
    }
    function* snoetSpin(a) {   // chasing his own tail
      yield* getUp(a);
      for (let k = 0; k < 10; k++) { a.face = -a.face; yield* rJump(a, 6, .16); }
      if (onScreen(a)) emote('stars', 2, a);
      yield* tween(1.6, p => { a.r = Math.sin(p * 18) * .12 * (1 - p); }); a.r = 0;
      yield* lieDown(a);
    }
    function* snoetSneeze(a) {
      const p0 = a.pose; hold(a, p0 === 'sleep' ? 'lie' : p0);
      yield* tween(.5, p => { a.sq = 1 - .06 * p; }); a.sq = 1.08;
      if (onScreen(a)) { let once = true; const sn = rParts((ps) => { if (!once) return; once = false; const n = A.petPoint(a, 'nose');
        for (let k = 0; k < 8; k++) ps.push(P({ x: n.x, y: n.y, vx: (a.face > 0 ? 1 : -1) * (40 + rnd() * 70), vy: (rnd() - .5) * 50, life: .5 })); },
        (g, p, t) => { g.fillStyle = `rgba(255,255,255,${1 - t})`; g.fillRect(p.x, p.y, 3, 3); }); setTimeout(() => stop(sn), 1500); }
      yield* wait(.15); a.sq = 1; yield* wait(1.2);
      if (rnd() < .4) { yield* tween(.4, p => { a.sq = 1 - .06 * p; }); a.sq = 1.08; yield* wait(.15); a.sq = 1; }
      yield* wait(2);
    }
    function* snoetBark(a) {   // something in the sky needs to be told off
      if (a.pose !== 'sit') yield* getUp(a);
      hold(a, 'sit'); a.r = noseDown(a, -.2);
      for (let k = 0; k < 4; k++) { if (onScreen(a)) emote('burst', .4, a); yield* rJump(a, 5, .2); hold(a, 'sit'); yield* wait(.35 + rnd() * .5); }
      a.r = 0; yield* wait(1.5); yield* lieDown(a);
    }
    function* snoetZoom(a) {
      yield* getUp(a);
      const [l, r] = area(a);
      for (let k = 0; k < 3; k++) { yield* rTo(a, k % 2 ? l + 20 : r - 20, PET.snoet.run * 2.2); }
      if (onScreen(a)) emote('sweat', 2, a);
      yield* rTo(a, clampArea(a, a.home), PET.snoet.run); hold(a, 'sit'); yield* wait(1.5); yield* lieDown(a);
    }
    function* pippaGroom(a) {
      if (a.pose !== 'sit') { hold(a, 'sit'); yield* wait(1); }
      for (let k = 0; k < 6; k++) { hold(a, 'paw'); a.r = noseDown(a, .05); yield* wait(.35); a.r = 0; yield* wait(.25); }
      hold(a, 'sit'); yield* wait(1.5);
      if (rnd() < .6) { hold(a, 'down'); yield* tween(.8, p => { a.r = noseDown(a, .1 * Math.sin(p * Math.PI)); }); a.r = 0; hold(a, 'sit'); }   // and the back
      yield* wait(2); hold(a, LIE(a));
    }
    function* pippaKnead(a) {
      hold(a, 'down');
      yield* tween(4 + rnd() * 3, p => { a.lift = (Math.floor(p * 18) % 2) * 1.5; a.sx = 1 + (Math.floor(p * 18) % 2) * .015; });
      a.lift = 0; a.sx = 1; if (onScreen(a)) emote('heart', 1.4, a);
      hold(a, LIE(a)); a.sx = 1.05; a.sq = .96; yield* wait(8 + rnd() * 10); a.sx = 1; a.sq = 1;   // a loaf
    }
    function* pippaStare(a) {   // she looks at Kamiel. For a long time. She does not blink.
      if (!onScreen(a)) return yield* rest(a);
      hold(a, 'sit'); toward(a, kx()); yield* wait(4);
      if (rnd() < .4) emote('angry', 1.4, a);
      yield* wait(3); a.face = -a.face; yield* wait(2); hold(a, LIE(a));
    }
    function* pebbelsHunt(a) {   // a butterfly. He will get it. (He won't.)
      if (!onScreen(a)) return yield* rest(a);
      yield* getUp(a);
      // the butterfly lives in the world (not on the screen) and never longer than 15 s: if his hunt gets cut off
      // (an event, he goes home, the place gets rebuilt) it flies off on its own instead of fluttering on forever
      const bf = { wx: a.wx + (a.face > 0 ? 1 : -1) * 120, y: a.feet - 60, t: 0 };
      Object.defineProperty(bf, 'x', { get: () => scrX(bf.wx), set: (v) => { bf.wx += v - scrX(bf.wx); } });
      const f = fx('front', 15, (g, age) => { bf.t += st.dt; if (age > 9 || a.gone || a.alpha <= 0) { bf.y -= 90 * st.dt; bf.wx += 40 * st.dt; } if (bf.y < -20) return;
        const x = bf.x + Math.sin(bf.t * 2.1) * 30, y = bf.y + Math.sin(bf.t * 3.3) * 14, w = Math.abs(Math.sin(bf.t * 18)) * 6 + 1;
        g.fillStyle = '#ffd23f'; g.fillRect(x - w, y - 4, w, 6); g.fillRect(x + 1, y - 4, w, 6); g.fillStyle = '#2a1408'; g.fillRect(x, y - 4, 1, 7); });
      toward(a, bf.x); hold(a, 'down');
      yield* tween(2.4, p => { a.sx = 1 + Math.sin(p * 30) * .03; });   // the wiggle
      a.sx = 1;
      const dist = worldX(bf.x) - a.wx - (a.face > 0 ? 20 : -20);
      yield* rJump(a, 40, .5, dist * .8);
      yield* tween(1.2, () => { bf.y -= 120 * st.dt; bf.x += 50 * st.dt; });
      hold(a, 'sit'); toward(a, bf.x); if (onScreen(a)) emote('?', 2, a);
      yield* tween(2.5, () => { bf.y -= 80 * st.dt; }); stop(f);
      yield* wait(1); yield* lieDown(a);
    }
    function* pebbelsRoll(a) {
      hold(a, LIE(a));
      yield* tween(3, p => { a.r = Math.sin(p * Math.PI * 4) * .22; }); a.r = 0;
      if (onScreen(a)) emote('heart', 1.5, a); yield* wait(3);
    }
    function* dobbyBinky(a) {   // the happy rabbit jump: up, a twist in the air, down
      if (a.pose !== 'stand') { hold(a, 'stand'); yield* wait(.3); }
      for (let k = 0, n = 1 + Math.floor(rnd() * 3); k < n; k++) {
        const s0 = a.face; hold(a, 'jump');
        yield* tween(.55, p => { a.lift = Math.sin(p * Math.PI) * 38; a.r = Math.sin(p * Math.PI * 2) * .5; a.sx = p > .3 && p < .6 ? -1 : 1; a.wx += (s0 > 0 ? 1 : -1) * 70 * st.dt; });
        a.lift = 0; a.r = 0; a.sx = 1; hold(a, null); yield* wait(.25);
      }
      if (onScreen(a)) emote('sparks', 1.4, a);
      yield* wait(1);
    }
    function* dobbyFlop(a) {   // falls over on his side, very dramatic, and sleeps
      hold(a, 'lie'); yield* wait(1.5);
      const side = rnd() < .5 ? -1 : 1;
      yield* tween(.25, p => { a.r = side * 1.3 * p * p; }); a.r = side * 1.3;
      hold(a, 'sleep'); a.r = side * 1.3; yield* wait(10 + rnd() * 15);
      yield* tween(.4, p => { a.r = side * 1.3 * (1 - p); }); a.r = 0; hold(a, 'lie');
    }
    function* dobbyMunch(a) {
      if (a.pose !== 'stand') { hold(a, 'stand'); yield* wait(.4); }
      hold(a, 'down');
      const bits = rParts((ps) => { if (rnd() < .08) { const n = A.petPoint(a, 'nose'); ps.push(P({ x: n.x, y: a.feet - 2, vx: (rnd() - .5) * 20, vy: -20, grav: 90, life: .5 })); } },
        (g, p, t) => { g.fillStyle = `rgba(90,170,60,${1 - t})`; g.fillRect(p.x, p.y, 2, 4); });
      yield* tween(5 + rnd() * 4, p => { a.sq = 1 + Math.sin(p * 90) * .015; }); a.sq = 1; stop(bits);
      hold(a, 'lie');
    }
    function* dobbyLook(a) {
      hold(a, 'up'); for (let k = 0; k < 3; k++) { yield* wait(1 + rnd()); a.face = -a.face; }
      yield* wait(1); hold(a, 'lie');
    }
    const PERS = {
      wifi: [[doze, 4], [rest, 3], [sitUp, 2], [shift, 2], [wifiDig, 1], [wifiToy, 1.5], [wifiBeg, 1]],
      snoet: [[doze, 3], [rest, 2], [sitUp, 2], [shift, 1], [snoetSpin, 1.5], [snoetSneeze, 1], [snoetBark, 1], [snoetZoom, 1]],
      pippa: [[doze, 5], [rest, 3], [sitUp, 1], [pippaGroom, 2], [pippaKnead, 1.5], [pippaStare, 1], [shift, .5]],
      pebbels: [[doze, 5], [rest, 3], [sitUp, 1.5], [pebbelsHunt, 1.5], [pebbelsRoll, 1.5], [shift, 1]],
      dobby: [[doze, 3], [rest, 3], [dobbyBinky, 1.5], [dobbyFlop, 1.5], [dobbyMunch, 2], [dobbyLook, 1.5], [shift, .5]],
    };
    const wpick = (list) => { let r = rnd() * list.reduce((s, x) => s + x[1], 0); for (const x of list) { r -= x[1]; if (r <= 0) return x[0]; } return list[0][0]; };
    function* life(a) {
      for (;;) {
        if (Date.now() > a.until) { yield* rLeave(a); return; }
        resetPose(a);
        yield* wpick(PERS[a.pet])(a);
      }
    }
    function* rLeave(a) {
      if (onScreen(a)) {
        yield* getUp(a);
        const side = a.cx < W / 2 ? -1 : 1;
        yield* rTo(a, worldX(W / 2 + side * (W / 2 + 90)), PET[a.pet].run * .7);
      }
      if (a.ball) a.ball.held = true;
      lg(`${NAMES[a.pet]} is weer vertrokken.`);
      a.gone = true;
    }
    // Kamiel arrives: those that are awake look at him; sometimes one comes over to say hello
    function* notice(a) {
      resetPose(a);
      lg(`Kamiel komt aan en ${NAMES[a.pet]} ligt daar ${a.pose === 'sleep' ? 'te slapen' : 'te luieren'}.`);
      if (a.pose === 'sleep' && rnd() < .35) return yield* life(a);   // fast asleep
      if (a.pose === 'sleep') { hold(a, LIE(a)); yield* wait(.6 + rnd()); }
      hold(a, SIT(a)); toward(a, kx()); emote('!', 1.2, a);
      yield* wait(1.5);
      if (!greetFor && rnd() < .65) { greetFor = a; request('begroeten'); yield* wait(8); if (greetFor === a && !a.busy) greetFor = null; }
      yield* life(a);
    }
    let greetFor = null;
    function arrived() {
      if (filming()) return;
      for (const a of residents) if (!a.busy && onScreen(a)) a.brain = notice(a);
    }
    // a new scene is made somewhere out of sight: whoever lay there has gone home; sometimes someone lies there already
    function placeNew(i) {
      for (const a of residents.slice()) if (a.place === i && !onScreen(a) && !a.busy) { a.gone = true; residents.splice(residents.indexOf(a), 1); }
      if (cfg.on === false || residents.length >= MAXRES || rnd() * 100 >= (cfg.pets_lying === undefined ? 20 : +cfg.pets_lying)) return;
      const free = PETS.filter(p => !isRes(p) && !(jarig && jarig.pet === p) && !(cfg.off || []).includes(p)); if (!free.length) return;
      const name = pick(free), c = A.placeCenter(i);
      let dx = 0; for (let t = 0; t < 12; t++) { dx = (rnd() * 2 - 1) * (A.PLACE / 2 - 90); if (Math.abs(dx) > 150 && residents.every(r => Math.abs(wrapD(r.wx - c - dx)) > 100)) break; }
      const a = makeResident(name, c + dx, FEET + (rnd() * 40 - 12), { pose: rnd() < .6 ? 'sleep' : LIE({ pet: name }) });
      a.brain = (function* () { yield* wait(rnd() * 20); yield* life(a); })();
    }
    // after a visit: sometimes they don't leave, they look for a spot and lie down
    function* settle(a) {
      let sx = W / 2; for (let t = 0; t < 20; t++) { sx = 90 + rnd() * (W - 180); if (Math.abs(sx - kx()) > 150 && residents.every(r => Math.abs(r.cx - sx) > 100)) break; }
      yield* petTo(a, sx, PET[a.pet].run * .5);
      const r = makeResident(a.pet, worldX(a.cx), a.feet, { face: a.face, pose: 'stand', lockPose: false });
      a.alpha = 0; r.brain = (function* () { yield* lieDown(r); yield* tween(.6, p => { r.feet = FEET + 14 * p; r.s = PET[r.pet].s * depthS(r.feet); }); yield* life(r); })();
      lg(`${NAMES[a.pet]} blijft nog wat en gaat liggen.`);
    }
    // tapping a resident on the tablet
    function tapPet(x, y) {
      for (const a of residents) {
        const u = 3.3 * a.s, w = 36 * u, h = 31 * u;
        if (a.busy || Math.abs(x - a.cx) > w / 2 || y < a.feet - h || y > a.feet + 6) continue;
        a.brain = (function* () {
          resetPose(a);
          if (a.pose === 'sleep') { hold(a, LIE(a)); emote('!', 1.2, a); yield* rJump(a, 10, .25); }
          hold(a, SIT(a)); emote('hearts', 2, a); a.eyes = 'hart'; yield* wait(2.2); a.eyes = '';
          yield* life(a);
        })();
        return true;
      }
      return false;
    }
    // the hello: the resident comes to Kamiel and does its own thing
    const GREET = {
      wifi: function* (a, side) { hold(a, 'down'); yield* tween(.4, p => { a.r = noseDown(a, .16 * p); }); yield* wait(.8); a.r = 0;
        for (let k = 0; k < 3; k++) { yield* rJump(a, 18, .3); emote('burst', .4, a); } hold(a, 'sit'); emote('hearts', 2, a); kam.eyes = 'blij'; yield* wait(2); },
      snoet: function* (a) { for (let k = 0; k < 8; k++) { a.face = -a.face; yield* rJump(a, 6, .15); }
        toward(a, kx()); for (let k = 0; k < 2; k++) { yield* rJump(a, 32, .4); emote('heart', .8, a); } kam.eyes = 'blij'; emote('hearts', 2); yield* wait(1.5); },
      pippa: function* (a, side) { const x0 = a.wx; yield* rTo(a, worldX(kx() - side * 70), 28); emote('hearts', 2, a); kam.eyes = 'dicht'; kam.blush = true;
        yield* rTo(a, x0, 28); a.face = -side; hold(a, 'sit'); yield* wait(1); hold(a, 'paw'); yield* wait(1.5); hold(a, 'sit'); kam.blush = false; },
      pebbels: function* (a, side) { kam.head = .2; hold(a, 'sit'); yield* wait(.6); yield* rJump(a, 22, .4); emote('?', 1.2, a);
        yield* wait(.5); emote('heart', 1.6, a); kam.eyes = 'blij'; yield* wait(1.6); kam.head = 0; },
      dobby: function* (a) { yield* dobbyBinky(a); toward(a, kx()); kam.head = .22; hold(a, 'up'); yield* wait(.8); emote('hearts', 2, a); kam.eyes = 'blij'; yield* wait(2); kam.head = 0; },
    };
    function* greetRun(a) {
      a.busy = true;
      try {
        resetPose(a);
        const side = a.cx > kx() ? 1 : -1; kam.face = side; kam.eyes = 'groot'; emote('!', 1); yield* wait(.8); kam.eyes = '';
        if (a.pose === 'sleep' || a.pose === 'lie') { hold(a, 'stand'); yield* wait(.4); }
        yield* rTo(a, worldX(kx() + side * 90), PET[a.pet].run * .8); toward(a, kx());
        yield* GREET[a.pet](a, side);
        kam.eyes = ''; kam.head = 0;
        if (rnd() < .5) yield* rTo(a, clampArea(a, a.home), PET[a.pet].run * .5);   // back to its spot, or it stays close
        else { const near = clampArea(a, worldX(kx() + side * 150)); yield* rTo(a, near, PET[a.pet].run * .4); }
        yield* lieDown(a);
        lg(`${NAMES[a.pet]} kwam Kamiel begroeten.`);
      } finally { a.busy = false; a.brain = life(a); greetFor = null; }
    }
    // particles that belong to a resident (not to an event)
    function rParts(emit, drawP) {
      const ps = [];
      return fx('front', 40, (g) => {   // never forever: if the resident's moment gets cut off, its particles still stop
        const dt = st.dt; emit(ps, dt);
        for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.age += dt; if (p.age > p.life) { ps.splice(i, 1); continue; } p.vy += (p.grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; drawP(g, p, p.age / p.life); }
      });
    }

    /* ---------- the events ---------- */
    const DEF = {
      // a resident housemate comes to say hello (see "housemates that stay a while")
      // a song with a tempo is playing and, now and then, everyone comes out for a big musical number, on the beat
      dansfeest: { long: true, run: function* () {
        const live0 = A.beat(), test = !live0, t0 = cur.t;
        const beatNow = () => { const b = A.beat(); if (b) return b; return test ? { bpm: 112, pos: (cur.t - t0) * 112 / 60 } : null; };
        const bpm = beatNow().bpm, solo = bpm >= 90 ? 4 : 2;
        const frac = (x) => x - Math.floor(x), hop = (x) => Math.sin(Math.PI * frac(x));
        // who dances: the housemates (not those switched off) and Heidi, in a row with Kamiel in the middle
        const names = PETS.filter(p => !(cfg.off || []).includes(p));
        const slotsX = [-405, -290, -175, 175, 290, 405, 420].map(x => W / 2 + x);
        const cast = [];
        names.forEach((n, i) => {
          const side = slotsX[i] < W / 2 ? -1 : 1, a = pet(n, side), r = residents.find(x => x.pet === n && onScreen(x) && !x.busy);
          if (r) { r.busy = true; r.hidden = r.alpha; r.alpha = 0; a.cx = r.cx; a.res = r; }   // the one lying here gets up and joins
          a.tx = slotsX[i]; a.sx0 = a.cx; a.home = a.cx; cast.push(a);
        });
        const heidiOn = !(cfg.off || []).includes('lama');
        const hd = heidiOn ? actor({ cx: W + 140, s: .78, set: 'heidi', face: -1, eyes: 'vies' }) : null;
        if (hd) { hd.tx = slotsX[names.length] || W / 2 + 400; hd.sx0 = hd.cx; hd.home = hd.cx; hd.llama = true; cast.push(hd); }
        // the stage: pools of light on the grass, beams from above, notes and confetti
        const COL = ['255,80,170', '80,200,255', '255,220,80', '170,120,255'];
        let glow = 0, beamOn = 0;
        fx('ground', 0, (g) => { if (glow <= 0) return; for (const a of cast.concat([{ cx: kx() }])) {
          const c = COL[Math.floor(beatNow() ? beatNow().pos : 0) % 4], gr = g.createRadialGradient(a.cx, FEET + 4, 4, a.cx, FEET + 4, 90);
          gr.addColorStop(0, `rgba(${c},${.35 * glow})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(a.cx, FEET + 4, 90, 20, 0, 0, 7); g.fill(); } });
        fx('screen', 0, (g) => { if (beamOn <= 0) return; const b = beatNow(); if (!b) return;
          g.save(); g.globalCompositeOperation = 'lighter';
          for (let k = 0; k < 4; k++) { const sw = Math.sin(b.pos * Math.PI / 4 + k * 1.6), x0 = W * (.12 + k * .25), x1 = x0 + sw * 220;
            const gr = g.createLinearGradient(x0, 0, x1, FEET); gr.addColorStop(0, `rgba(${COL[k]},${.28 * beamOn})`); gr.addColorStop(1, `rgba(${COL[k]},0)`);
            g.fillStyle = gr; g.beginPath(); g.moveTo(x0 - 10, -10); g.lineTo(x0 + 10, -10); g.lineTo(x1 + 90, FEET + 20); g.lineTo(x1 - 90, FEET + 20); g.closePath(); g.fill(); }
          g.restore(); });
        const conf = []; let confOn = false;
        fx('screen', 0, (g) => { const dt = st.dt;
          if (confOn) for (let k = 0; k < 3; k++) conf.push({ x: rnd() * W, y: -10, vx: (rnd() - .5) * 60, vy: 60 + rnd() * 90, r: rnd() * 6, c: COL[Math.floor(rnd() * 4)], life: 6 });
          for (let i = conf.length - 1; i >= 0; i--) { const p = conf[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; if (p.life < 0 || p.y > H) { conf.splice(i, 1); continue; }
            g.fillStyle = `rgb(${p.c})`; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillRect(-4, -2, 8, 4); g.restore(); } });
        const notes = [];
        fx('screen', 0, (g) => { const dt = st.dt; for (let i = notes.length - 1; i >= 0; i--) { const n = notes[i]; n.t += dt; if (n.t > 2) { notes.splice(i, 1); continue; }
          g.globalAlpha = 1 - n.t / 2; sprC(g, SP.note, n.x + Math.sin(n.t * 4) * 10, n.y - n.t * 50, 3.2); } g.globalAlpha = 1; });
        const burstNotes = () => { for (const a of cast) if (rnd() < .5) notes.push({ x: a.cx, y: a.feet - 110, t: 0 }); };
        // set a dancer for this frame (pets have lift, llamas lift their feet)
        const put = (a, o) => {
          if (a.llama) { a.feet = FEET - (o.lift || 0); a.r = o.r || 0; a.sq = o.sq || 1; a.lockPose = !!o.pose; a.pose = o.pose || 'stand'; }
          else { a.lift = o.lift || 0; a.r = o.r || 0; a.sq = o.sq || 1; a.sx = o.sx || 1; a.lockPose = !!o.pose; a.pose = o.pose || 'stand'; }
          if (o.cx !== undefined) a.cx = o.cx; if (o.face) a.face = o.face; a.rate = 9;
        };
        // the plan, in beats
        const S = { in: 0, bounce: 8, wave: 16, solo: 24 }; S.chorus = S.solo + (cast.length + 1) * solo; S.finale = S.chorus + 8; S.out = S.finale + 6; S.end = S.out + 6;
        try {
        kam.eyes = 'groot'; emote('!', 1.4);
        let b0 = null, lastBeat = -1, stopped = false, prevPos = 0;
        for (;;) {
          const bt = beatNow();
          if (!bt) { stopped = true; break; }   // the music stopped: the show is over
          if (b0 === null) b0 = Math.ceil(bt.pos) + 1;
          // the speaker jumped (another position report, a skip): keep the dance going, still on the beat
          else { const diff = bt.pos - (prevPos + st.dt * bpm / 60); if (Math.abs(diff) > .5) b0 += Math.round(diff); }
          prevPos = bt.pos;
          const lb = bt.pos - b0, beat = Math.floor(lb), fr = frac(lb);
          if (beat !== lastBeat) { lastBeat = beat; if (beat >= S.bounce && beat < S.out && beat % 2 === 0) burstNotes(); }
          glow = clamp((lb + 2) / 4, 0, 1) * (lb > S.out ? clamp(1 - (lb - S.out) / 4, 0, 1) : 1);
          beamOn = clamp((lb - S.bounce + 2) / 4, 0, 1) * (lb > S.finale + 2 ? clamp(1 - (lb - S.finale - 2) / 3, 0, 1) : 1);
          confOn = lb >= S.chorus && lb < S.finale + 3;
          if (lb < 0) { kam.head = .12 * hop(bt.pos); yield; continue; }   // Kamiel hears it coming
          kam.eyes = lb < S.finale ? 'blij' : kam.eyes;
          // Kamiel himself: a happy bounce, his own solo, the kick line
          if (lb < S.solo) { kam.y = hop(lb) * 16; kam.head = .1 * hop(lb); kam.sq = 1 - .06 * Math.exp(-fr * 8); kam.face = Math.floor(lb / 4) % 2 ? 1 : -1; }
          cast.forEach((a, i) => {
            const P = PET[a.pet] || { s: 1 }, wiggle = (i % 2 ? 1 : -1);
            if (lb < S.bounce) {   // the entrance: hopping in, one after another, like a parade
              const p = clamp((lb - i * .5) / 6, 0, 1);
              put(a, { cx: lerp(a.sx0, a.tx, ez(p)), lift: p > 0 && p < 1 ? hop(lb) * 14 : 0, pose: p > 0 && p < 1 ? 'walk' : 'stand', face: p < 1 ? (a.tx > a.sx0 ? 1 : -1) : (a.tx < W / 2 ? 1 : -1) });
            } else if (lb < S.wave) {   // everyone bounces together
              const up = hop(lb);
              put(a, { cx: a.tx, lift: up * 18, sq: 1 - .12 * Math.exp(-fr * 8), pose: a.llama ? (up > .3 ? 'tilt' : 'stand') : (up > .3 ? 'jump' : 'stand'), face: Math.floor(lb / 2) % 2 ? 1 : -1 });
            } else if (lb < S.solo) {   // the wave, rolling through the line
              const local = lb - S.wave - i * .35, on = local >= 0 && (local % 2) < 1;
              put(a, { cx: a.tx, lift: on ? hop(local) * 30 : 0, pose: on ? (a.llama ? 'tilt' : 'jump') : 'stand', r: on ? wiggle * .1 * hop(local) : 0, face: a.tx < W / 2 ? 1 : -1 });
            }
          });
          // the solos: one after the other in the spotlight; the others sway
          if (lb >= S.solo && lb < S.chorus) {
            const k = Math.floor((lb - S.solo) / solo), t = (lb - S.solo) - k * solo;
            cast.forEach((a, i) => { if (i !== k) put(a, { cx: a.tx, r: Math.sin(lb * Math.PI) * .07, pose: a.llama ? 'stand' : (a.pet === 'dobby' ? 'stand' : 'sit') }); });
            if (k < cast.length) {
              const a = cast[k], f = frac(t);
              kam.y = 0; kam.sq = 1; kam.head = .06 * hop(lb); kam.face = a.cx > kx() ? 1 : -1;
              if (a.llama) {   // Heidi: refuses. Then does one perfect pirouette. Then pretends it never happened.
                if (t < solo / 2) { put(a, { cx: a.tx, pose: 'stand', face: a.tx > W / 2 ? -1 : 1 }); a.eyes = 'vies'; if (f < .05 && t < 1) emote('angry', 1, a); }
                else { a.eyes = 'blij'; put(a, { cx: a.tx, lift: hop(t / 2) * 26, pose: 'tilt', face: Math.floor(t * 4) % 2 ? 1 : -1 }); if (t > solo - .2) { a.eyes = 'vies'; emote('dots', 1.5, a); } }
              } else if (a.pet === 'wifi') put(a, { cx: a.tx, lift: hop(t * 2) * 18, pose: 'jump', face: Math.floor(t * 2) % 2 ? 1 : -1 });   // spinning, spinning
              else if (a.pet === 'snoet') put(a, { cx: a.tx, lift: hop(t / 2) * 75, pose: 'jump', r: frac(t / 2) * Math.PI * 2 });   // a twirl, high in the air
              else if (a.pet === 'pippa') { put(a, { cx: a.tx, lift: 14 + hop(t) * 12, pose: 'jump', r: Math.sin(t * Math.PI / 2) * .3 }); if (f < .04) emote('sparks', .8, a); }   // ballet
              else if (a.pet === 'pebbels') { const dir = a.face > 0 ? 1 : -1; a.pose = 'walk'; a.lockPose = true; a.rate = -9; a.cx = a.tx - dir * 60 * (t / solo); a.lift = 0; a.r = 0; }   // the moonwalk
              else if (a.pet === 'dobby') put(a, { cx: a.tx, lift: hop(t) * 46, pose: 'jump', r: Math.sin(f * Math.PI * 2) * .6, sx: f > .35 && f < .65 ? -1 : 1 });   // binkies
              if (f < .04 && (a.pet === 'wifi' || a.pet === 'snoet')) emote('burst', .4, a);
            } else {   // Kamiel's own solo, last: the big finish of the solos
              kam.y = hop(t) * 46; kam.r = Math.sin(t * Math.PI / 2) * .18; kam.face = Math.floor(t) % 2 ? 1 : -1; kam.head = .15 * hop(t);
              if (frac(t) < .04) emote('sparks', .8);
            }
          }
          // the kick line: everyone in time, tilting left, right, left
          if (lb >= S.chorus && lb < S.finale) {
            const side = Math.floor(lb) % 2 ? 1 : -1;
            cast.forEach(a => put(a, { cx: a.tx, lift: hop(lb * 2) * 10, r: side * .16, pose: a.llama ? 'tilt' : 'jump', face: side }));
            kam.r = side * .12; kam.y = hop(lb * 2) * 10; kam.face = side; kam.head = .08;
          }
          // the finale: one big jump together, and then the pose
          if (lb >= S.finale && lb < S.out) {
            const t = lb - S.finale;
            if (t < 1) { cast.forEach(a => put(a, { cx: a.tx, lift: hop(t) * 70, pose: a.llama ? 'tilt' : 'jump', face: a.tx < W / 2 ? 1 : -1 })); kam.y = hop(t) * 80; kam.r = 0; }
            else {
              if (lastBeat === S.finale + 1 && fr < .05) { cast.forEach(a => emote('hearts', 2.5, a)); emote('hearts', 2.5); for (let k = 0; k < 60; k++) conf.push({ x: kx() + (rnd() - .5) * 200, y: FEET - 150, vx: (rnd() - .5) * 600, vy: -200 - rnd() * 300, r: 0, c: COL[k % 4], life: 3 }); }
              cast.forEach(a => { put(a, { cx: a.tx, pose: a.llama ? 'tilt' : (a.pet === 'dobby' ? 'up' : 'sit'), face: a.tx < W / 2 ? 1 : -1 }); if (a.llama) a.eyes = 'blij'; });
              kam.y = 0; kam.r = 0; kam.head = -.1; kam.eyes = 'blij'; kam.sq = 1;
            }
          }
          // and off they go (those that were lying here go back to their spot)
          if (lb >= S.out) {
            const p = clamp((lb - S.out) / 5, 0, 1);
            cast.forEach(a => { const to = a.res ? a.res.cx : a.home; put(a, { cx: lerp(a.tx, to, ez(p)), lift: p < 1 ? hop(lb) * 10 : 0, pose: p < 1 ? 'walk' : 'stand', face: to > a.tx ? 1 : -1 }); });
            kam.head = 0; kam.eyes = '';
            if (lb >= S.end) break;
          }
          yield;
        }
        if (stopped) { kam.eyes = 'groot'; emote('?', 1.5); cast.forEach(a => { if (!a.llama) { a.pose = 'stand'; a.lift = 0; } }); yield* wait(1); }
        } finally {
          for (const a of cast) { a.alpha = 0; if (a.res) { a.res.alpha = a.res.hidden || 1; a.res.busy = false; } }
          kam.y = 0; kam.r = 0; kam.head = 0; kam.eyes = ''; kam.sq = 1;
        }
      } },
      /* ---------- little stories without words ---------- */
      // Heidi's revenge: she pushes Kamiel out of the picture and takes over the whole screen, until the gang comes back for her
      heidiwraak: { long: true, run: function* () {
        const side = rnd() < .5 ? -1 : 1;
        const h = actor({ cx: W / 2 + side * (W / 2 + 130), s: .86, set: 'heidi', face: -side, eyes: 'vies' });
        yield* actorTo(h, kx() + side * 125, 70); h.face = -side;
        emote('angry', 1.4, h); kam.face = side; kam.eyes = 'groot'; emote('!', 1.2); yield* wait(1.4);
        // the shove
        yield* actorTo(h, kx() + side * 70, 140);
        kam.eyes = 'x'; emote('stars', 1.5);
        yield* tween(1, p => { kam.x = lerp(0, -side * (W / 2 + 160), ez(p)); kam.r = -side * .35 * Math.sin(p * Math.PI); kam.y = Math.sin(p * Math.PI) * 50; });
        kam.r = 0; kam.y = 0; kam.eyes = '';
        // the takeover: she walks to the middle and comes much too close
        yield* actorTo(h, W / 2, 60); h.face = side; yield* wait(.8); h.face = -side; yield* wait(.6);
        h.layer = 'front'; h.lockPose = true; h.pose = 'walk'; h.rate = 3;
        yield* tween(3.2, p => { const e = ez(p); h.s = lerp(.86, 2.6, e); h.feet = lerp(FEET, H + 300, e); });
        h.pose = 'tilt'; h.eyes = 'blij'; h.outfit = ['kroon']; emote('sparks', 1.6, h);
        const glow = fx('screen', 0, (g) => { g.fillStyle = 'rgba(255,240,250,.06)'; g.fillRect(0, 0, W, H); });
        for (let k = 0; k < 7; k++) {   // she chews, she looks at you, she does not care
          yield* tween(2.6, p => { h.sq = 1 + Math.sin(p * 30) * .015; });
          h.face = k % 2 ? side : -side; h.eyes = pick(['blij', 'vies', 'dicht', 'blij']);
          if (k === 3) emote('dots', 2, h);
        }
        stop(glow);
        // here they come: Kamiel and the whole gang, marching in
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => { const a = pet(n, -side); a.cx -= side * i * 50; return a; });
        kam.x = -side * (W / 2 + 120); kam.eyes = 'boos';
        yield* par(walkTo(-side * 240, 90), ...gang.map((a, i) => petTo(a, W / 2 - side * (300 + i * 26), PET[a.pet].run)));
        emote('angry', 1.5); gang.forEach(a => emote('burst', .6, a)); yield* wait(1.2);
        h.eyes = 'groot'; emote('!?', 1.4, h);
        // she shrinks back to her own size, and out she goes
        yield* tween(1.6, p => { const e = ez(p); h.s = lerp(2.6, .86, e); h.feet = lerp(H + 300, FEET, e); });
        h.layer = 'back'; h.pose = 'walk'; h.lockPose = false; h.outfit = [];
        yield* par(actorTo(h, W / 2 + side * (W / 2 + 170), 170), walkTo(side * 80, 130), ...gang.map((a, i) => petTo(a, W / 2 + side * (40 + i * 30), PET[a.pet].run * 1.3)));
        kam.eyes = 'blij'; emote('hearts', 2.5); gang.forEach(a => { emote('hearts', 2, a); });
        for (let k = 0; k < 2; k++) yield* par(hop(40, .5), ...gang.map(a => petJump(a, 24, .4)));
        yield* wait(1.2);
        yield* par(walkTo(0, 70), ...gang.map(a => petLeave(a, -side, PET[a.pet].run)));
        kam.eyes = '';
      } },
      // a ufo comes for Dobby, and brings him back… a little different
      ufo: { long: true, run: function* () {
        const side = rnd() < .5 ? -1 : 1, d = pet('dobby', side);
        yield* petTo(d, kx() + side * 170, 60); hold(d, 'down');
        const U = { x: W / 2 - side * (W / 2 + 140), y: 70, beam: 0, wob: 0 };
        fx('back', 0, (g) => {
          U.wob += st.dt;
          if (U.beam > 0) { const gr = g.createLinearGradient(0, U.y, 0, FEET + 10); gr.addColorStop(0, `rgba(170,255,200,${.55 * U.beam})`); gr.addColorStop(1, `rgba(170,255,200,${.12 * U.beam})`);
            g.fillStyle = gr; g.beginPath(); g.moveTo(U.x - 18, U.y + 18); g.lineTo(U.x + 18, U.y + 18); g.lineTo(U.x + 70, FEET + 10); g.lineTo(U.x - 70, FEET + 10); g.closePath(); g.fill(); }
          sprC(g, SP.ufo, U.x, U.y + Math.sin(U.wob * 3) * 5, 6);
        });
        yield* tween(3, p => { U.x = lerp(W / 2 - side * (W / 2 + 140), d.cx, ez(p)); });
        kam.face = side; kam.eyes = 'groot'; emote('!', 1.5);
        yield* tween(.8, p => { U.beam = p; });
        hold(d, 'jump'); d.eyes = 'groot';
        yield* tween(3, p => { d.lift = (FEET - U.y - 40) * ez(p); d.r = Math.sin(p * 12) * .3; d.s = PET.dobby.s * (1 - .5 * p); });
        d.alpha = 0; yield* tween(.5, p => { U.beam = 1 - p; });
        yield* tween(1.2, p => { U.y = 70 - 200 * ez(p); });
        // panic
        kam.eyes = 'groot'; emote('sweat', 4);
        for (let k = 0; k < 3; k++) { yield* walkTo(k % 2 ? -120 : 120, 200, 16); }
        yield* walkTo(0, 150, 14); kam.face = side; emote('?', 2); yield* wait(2.5);
        // he's back
        U.x = d.cx; yield* tween(1.4, p => { U.y = -130 + 200 * ez(p); });
        yield* tween(.6, p => { U.beam = p; });
        d.alpha = 1; d.eyes = 'groot';
        const ant = fx('front', 0, (g) => { if (d.alpha <= 0) return; const h0 = A.petPoint(d, 'head'); g.strokeStyle = '#3aff6a'; g.lineWidth = 2;
          for (const o of [-5, 5]) { g.beginPath(); g.moveTo(h0.x + o, h0.y); g.lineTo(h0.x + o * 2, h0.y - 22); g.stroke(); g.fillStyle = '#3aff6a'; g.beginPath(); g.arc(h0.x + o * 2, h0.y - 23, 3.5, 0, 7); g.fill(); } });
        yield* tween(2.5, p => { d.lift = (FEET - U.y - 40) * (1 - ez(p)); d.s = PET.dobby.s * (.5 + .5 * p); d.r = Math.sin(p * 10) * .2 * (1 - p); });
        d.lift = 0; d.r = 0; hold(d, null);
        yield* tween(.5, p => { U.beam = 1 - p; });
        yield* tween(1.5, p => { U.x = lerp(d.cx, W / 2 + side * (W / 2 + 160), ez(p)); U.y = 70 - 60 * p; });
        kam.eyes = ''; emote('?', 1.5); yield* wait(1);
        for (let k = 0; k < 2; k++) { yield* petJump(d, 34, .45); emote('sparks', .8, d); }
        emote('dots', 2); yield* wait(1.5);
        yield* petLeave(d, side, 60); stop(ant);
      } },
      // the housemates move house: they carry something away, and bring it back… upside down
      verhuis: { can: () => groundHits().length > 0, long: true, run: function* () {
        const hh = groundHits().filter(x => !x.it.on).sort((a, b) => Math.abs(a.x + a.w / 2 - W / 2) - Math.abs(b.x + b.w / 2 - W / 2))[0]; if (!hh) return;
        const cx0 = hh.x + hh.w / 2, side = cx0 < W / 2 ? -1 : 1, foot = hh.foot;
        const crew = ['wifi', 'snoet', 'pebbels'].filter(p => !(cfg.off || []).includes(p)).map(n => pet(n, side));
        const off = { x: 0, y: 0, r: 0 };
        cur.itemOff = (it) => it === hh.it ? off : null;
        yield* par(...crew.map((a, i) => petTo(a, cx0 + (i - 1) * hh.w * .3, PET[a.pet].run)));
        kam.face = side; emote('?', 2);
        crew.forEach(a => hold(a, 'down')); yield* wait(.8);
        yield* tween(.6, p => { off.y = -16 * p; }); crew.forEach(a => { hold(a, null); a.lift = 6; });
        const exit = side * (W / 2 + hh.w + 80);
        yield* par(tween(5, p => { const e = ez(p); off.x = (exit - (cx0 - W / 2)) * e; off.r = Math.sin(p * 20) * .04; crew.forEach((a, i) => { a.cx = cx0 + (i - 1) * hh.w * .3 + off.x; a.pose = 'walk'; a.face = side; }); }));
        crew.forEach(a => { a.alpha = 0; });
        kam.eyes = 'groot'; emote('!?', 1.8); yield* wait(2); kam.eyes = ''; emote('dots', 2.5); yield* wait(3);
        // back it comes, the wrong way up
        crew.forEach(a => { a.alpha = 1; a.face = -side; });
        yield* tween(5, p => { const e = ez(p); off.x = (exit - (cx0 - W / 2)) * (1 - e); off.r = Math.PI * Math.min(1, p * 1.2); off.y = -16 - Math.sin(p * Math.PI) * 6 + (hh.h * .9) * Math.min(1, p * 1.2) * 0;
          crew.forEach((a, i) => { a.cx = cx0 + (i - 1) * hh.w * .3 + off.x; a.pose = 'walk'; }); });
        off.y = 0; crew.forEach(a => { a.lift = 0; hold(a, 'sit'); emote('hearts', 1.6, a); });
        kam.eyes = 'groot'; emote('?', 2); yield* wait(2.5); kam.eyes = ''; emote('dots', 2); yield* wait(2);
        yield* par(...crew.map(a => petLeave(a, rnd() < .5 ? -1 : 1, PET[a.pet].run)));
        // it stays upside down: keep that for this place
        hh.it.flipY = true; cur.itemOff = null;
      } },
      // at night: everything goes dark, and two eyes come closer… it's only Pippa
      ogen: { can: () => A.night(), run: function* () {
        let dark = 0;
        fx('screen', 0, (g) => { if (dark > 0) { g.fillStyle = `rgba(0,0,6,${.93 * dark})`; g.fillRect(0, 0, W, H); } });
        const E = { x: 120, y: FEET - 34, on: 0, blink: 0 };
        fx('screen', 0, (g) => { if (E.on <= 0) return; const open = E.blink > 0 ? .15 : 1;
          for (const o of [-16, 16]) { g.fillStyle = `rgba(255,230,60,${E.on})`; g.beginPath(); g.ellipse(E.x + o, E.y, 10, 10 * open, 0, 0, 7); g.fill();
            g.fillStyle = `rgba(0,0,0,${E.on})`; g.fillRect(E.x + o - 1, E.y - 5 * open, 2, 10 * open); } E.blink = Math.max(0, E.blink - st.dt); });
        yield* tween(2, p => { dark = p; });
        kam.eyes = 'groot'; emote('sweat', 3); yield* wait(2);
        E.on = 1; yield* wait(1.5); E.blink = .2; yield* wait(1.2);
        yield* shiver(1.2, 4);
        yield* tween(4, p => { E.x = lerp(120, kx() - 150, ez(p)); if (p > .5 && p < .55) E.blink = .2; });
        kam.eyes = 'x'; emote('!', 1.2); yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 50; }); kam.y = 0;
        const c = pet('pippa', -1); c.cx = E.x; hold(c, 'sit'); c.face = 1;
        E.on = 0; yield* tween(1.2, p => { dark = 1 - p; });
        emote('dots', 2, c); kam.eyes = ''; yield* wait(1.5); emote('heart', 1.5, c); kam.eyes = 'blij'; emote('sweat', 2); yield* wait(2);
        hold(c, null); yield* petLeave(c, -1, PET.pippa.run);
      } },

      /* ---------- more little stories with the housemates ---------- */
      // one of them drags something into the scene, all by itself, and is very proud of it
      brengen: { run: function* () {
        const pool = A.OBJ.filter(o => o.kind === 'grond' && !o.sign && !o.tv && o.size && A.ready(o.img)); if (!pool.length) return;
        const o = pick(pool), name = (pick(PETS.filter(p => !(cfg.off || []).includes(p))) || 'wifi'), side = rnd() < .5 ? -1 : 1;
        const h = clamp(90 + rnd() * 50, 60, 150), w = h * o.size[0] / o.size[1], to = W / 2 + side * (150 + rnd() * 140);
        let x = W / 2 + side * (W / 2 + w / 2 + 60), r = 0;
        const it = fx('back', 0, (g) => { g.save(); g.translate(x, FEET + 10); g.rotate(r); g.drawImage(o.img, -w / 2, -h, w, h); g.restore(); });
        const a = pet(name, side); a.cx = x + side * (w / 2 + 20); a.face = -side;
        kam.face = side; emote('?', 2);
        // pushing, with little stops to catch its breath
        while (Math.abs(x - to) > 2) {
          const step = Math.min(Math.abs(x - to), 120);
          a.pose = 'walk'; a.lockPose = true; a.rate = 5;
          yield* tween(1.3, p => { const nx = x - side * step * st.dt / 1.3; x = Math.abs(nx - to) < 2 ? to : nx; r = Math.sin(cur.t * 9) * .03; a.cx = x + side * (w / 2 + 20); });
          a.lockPose = false; hold(a, 'down'); emote('sweat', .8, a); yield* wait(.6); hold(a, null);
        }
        r = 0; stop(it); A.addItem(o, x - W / 2, h);
        yield* petTo(a, x - side * (w / 2 + 40), PET[name].run * .6); a.face = side; hold(a, name === 'dobby' ? 'up' : 'sit');
        emote('sparks', 1.5, a); kam.eyes = 'groot'; emote('!', 1.2); yield* wait(1.5);
        kam.eyes = 'blij'; emote('heart', 1.6); emote('hearts', 1.8, a); yield* wait(2); kam.eyes = '';
        hold(a, null); yield* petLeave(a, -side, PET[name].run);
      } },
      // skydiving in, with a parachute that lands right on Kamiel's head
      skydive: { long: true, run: function* () {
        const name = (pick(PETS.filter(p => !(cfg.off || []).includes(p))) || 'snoet'), a = pet(name, 1);
        let ax = W / 2 + (rnd() < .5 ? -1 : 1) * (120 + rnd() * 160), cy = -60, open = 0, chute = { x: 0, y: 0, on: true, drop: 0 };
        a.cx = ax; a.feet = cy; a.layer = 'front'; hold(a, 'jump');
        const COL = ['#ff3d8b', '#ffffff', '#3db8ff', '#ffffff', '#ffd23f', '#ffffff'];
        fx('front', 0, (g) => {
          if (!chute.on) return;
          const cx = chute.x, top = chute.y, rw = 70 * open, rh = 44 * open; if (open <= 0) return;
          if (!chute.drop) { g.strokeStyle = 'rgba(40,40,40,.7)'; g.lineWidth = 1.2; const hp = A.petPoint(a, 'head');
            for (const dx of [-rw, -rw / 2, rw / 2, rw]) { g.beginPath(); g.moveTo(cx + dx, top); g.lineTo(hp.x, hp.y); g.stroke(); } }
          for (let k = 0; k < 6; k++) { g.fillStyle = COL[k]; g.beginPath(); g.moveTo(cx, top - rh * (1 - chute.drop * .7)); g.arc(cx, top, rw, Math.PI + k * Math.PI / 6, Math.PI + (k + 1) * Math.PI / 6); g.closePath(); g.fill(); }
        });
        emote('!', 1.2); kam.head = -.25; kam.eyes = 'groot';
        yield* tween(1.2, p => { cy = -60 + 120 * p * p; a.feet = cy; a.r = Math.sin(p * 20) * .5; });   // free fall, spinning
        a.r = 0; yield* tween(.5, p => { open = ez(p); });
        // floating down, swaying
        const fallFrom = cy;
        yield* tween(8, p => { cy = lerp(fallFrom, FEET, p); a.feet = cy; a.cx = ax + Math.sin(p * 9) * 40; a.r = Math.cos(p * 9) * .15;
          chute.x = a.cx; chute.y = cy - 120; kam.head = -.25 + .2 * p; kam.face = a.cx > kx() ? 1 : -1; });
        a.r = 0; a.feet = FEET; hold(a, 'down'); emote('burst', .5, a); yield* wait(.3); hold(a, null);
        // the parachute sails on… onto Kamiel
        chute.drop = 1; const c0x = chute.x, c0y = chute.y, hd = () => kp(260, 120);
        yield* tween(1.6, p => { chute.x = lerp(c0x, hd().x, ez(p)); chute.y = lerp(c0y, hd().y + 30, ez(p)); open = 1 + .3 * p; });
        kam.eyes = 'dicht'; emote('?', 1.5); yield* shiver(1.5, 4);
        yield* tween(1.2, p => { chute.x = hd().x; chute.y = hd().y + 30; kam.x = Math.sin(p * 12) * 15; }); kam.x = 0;
        // the housemate pulls it off him
        yield* petTo(a, kx() + 90, PET[name].run); a.face = -1; hold(a, 'down'); yield* wait(.4);
        yield* tween(.8, p => { chute.x = lerp(hd().x, a.cx + 60, p); chute.y = lerp(hd().y + 30, FEET - 10, p); open = 1.3 - .9 * p; });
        kam.eyes = 'groot'; emote('!', 1); yield* wait(.8); kam.eyes = 'blij'; emote('heart', 1.4, a); hold(a, null);
        yield* tween(2.5, p => { a.cx += 90 * st.dt; chute.x = a.cx + 40; a.pose = 'walk'; });
        chute.on = false; yield* petLeave(a, 1, PET[name].run); kam.eyes = ''; kam.head = 0;
      } },
      // lost: it doesn't know the way, looks around, gets sad, and Kamiel walks it to the right side
      verdwaald: { long: true, run: function* () {
        const name = (pick(PETS.filter(p => !(cfg.off || []).includes(p))) || 'dobby'), side = rnd() < .5 ? -1 : 1, a = pet(name, side);
        yield* petTo(a, W / 2 + side * 260, PET[name].run * .6);
        for (const tx of [W / 2 + side * 120, W / 2 + side * 360, W / 2 + side * 200]) {
          hold(a, 'stand'); a.face = -a.face; emote('?', 1.4, a); yield* wait(1.4); hold(a, null);
          yield* petTo(a, tx, PET[name].run * .5);
        }
        hold(a, name === 'dobby' ? 'lie' : 'sit'); emote('tears', 3, a); yield* wait(3);
        kam.face = side; emote('!', 1.2); yield* walkTo(side * 120, 60);
        kam.head = .2; a.face = -side; hold(a, name === 'dobby' ? 'up' : 'sit'); emote('heart', 1.5, a); emote('heart', 1.5); yield* wait(1.8); kam.head = 0;
        // follow me
        const way = -side;
        hold(a, null);
        yield* par(walkTo(way * (W / 2 - 60), 55), (function* () { yield* wait(.8); yield* petTo(a, W / 2 + way * (W / 2 - 160), 50); })());
        kam.face = -way; a.face = way; emote('hearts', 2, a); yield* petJump(a, 24, .4); yield* wait(.4);
        yield* petLeave(a, way, PET[name].run * 1.2);
        kam.eyes = 'blij'; emote('sparks', 1.4); yield* wait(1); kam.eyes = '';
        yield* walkTo(0, 70);
      } },
      // all of a sudden: a chase, one after the other through the whole scene, and back again
      sprint: { run: function* () {
        const names = PETS.filter(p => !(cfg.off || []).includes(p)); if (!names.length) return;
        const order = names.slice().sort(() => rnd() - .5), side = rnd() < .5 ? -1 : 1;
        kam.eyes = 'groot'; emote('!', 1);
        for (let lap = 0; lap < 2; lap++) {
          const dir = lap ? side : -side, runners = order.map((n, i) => { const a = pet(n, -dir); a.cx -= -dir * i * 70; a.rate = 18; return a; });
          const dust = particles('front', { until: cur.t + 4, emit: (ps) => { for (const a of runners) if (rnd() < .4 && a.cx > 0 && a.cx < W) ps.push(P({ x: a.cx - dir * 20, y: FEET - 2, vx: -dir * 30, vy: -20, life: .6 })); },
            draw: (g, p, tt) => { g.fillStyle = `rgba(200,180,140,${.6 * (1 - tt)})`; g.beginPath(); g.arc(p.x, p.y, 4 + tt * 6, 0, 7); g.fill(); } });
          yield* par(...runners.map(a => (function* () { yield* petTo(a, W / 2 + dir * (W / 2 + 120), 360 + rnd() * 80); if (rnd() < .3) emote('burst', .4, a); a.alpha = 0; })()),
            (function* () { yield* tween(2.6, p => { const lead = runners.reduce((m, a) => a.alpha > 0 && Math.abs(a.cx - W / 2) < Math.abs(m - W / 2) ? a.cx : m, W); kam.face = lead > kx() ? 1 : -1; }); })());
          stop(dust); yield* wait(.8);
        }
        kam.eyes = 'x'; emote('stars', 2.5); yield* tween(2.5, p => { kam.r = Math.sin(p * 14) * .1 * (1 - p); }); kam.r = 0; kam.eyes = '';
      } },
      // a tower: the housemates climb on top of each other… and fall over
      toren: { run: function* () {
        const names = ['pebbels', 'wifi', 'pippa', 'snoet', 'dobby'].filter(p => !(cfg.off || []).includes(p)); if (names.length < 2) return;
        const side = rnd() < .5 ? -1 : 1, x = W / 2 + side * 210, stack = [];
        const crew = names.map((n, i) => pet(n, i % 2 ? -side : side));
        yield* par(...crew.map((a, i) => petTo(a, i ? x + (i % 2 ? -1 : 1) * (80 + i * 22) : x, PET[a.pet].run * 1.3)));
        crew.forEach(a => { a.face = a.cx < x ? 1 : a.cx > x ? -1 : -side; });
        for (const [i, a] of crew.entries()) {   // one by one they climb up
          if (i) { const h0 = stack.reduce((sum, b) => sum + 58 * b.s, 0); yield* petJump(a, h0 + 30, .5, x); a.lift = h0; a.face = -side; hold(a, 'stand'); }
          stack.push(a); emote('sparks', .6, a); yield* wait(.3);
        }
        kam.face = side; kam.eyes = 'groot'; emote('!?', 2);
        yield* tween(3, p => { stack.forEach((a, i) => { a.cx = x + Math.sin(cur.t * 4 + i * .3) * i * 4 * (.5 + p); a.r = Math.sin(cur.t * 4) * .04 * i; }); });
        // timber!
        emote('!', 1.2, stack[stack.length - 1]);
        yield* tween(1, p => { stack.forEach((a, i) => { a.cx = x + side * i * 50 * ez(p); a.lift = Math.max(0, a.lift * (1 - p * p)); a.r = side * i * .3 * p; }); });
        stack.forEach(a => { a.lift = 0; a.r = 0; hold(a, a.pet === 'dobby' ? 'lie' : 'lie'); emote(pick(['stars', 'dots', 'sweat']), 2, a); });
        kam.eyes = ''; emote('sweat', 2); yield* wait(2.5);
        stack.forEach(a => hold(a, null));
        yield* par(...stack.map(a => petLeave(a, rnd() < .5 ? -1 : 1, PET[a.pet].run)));
      } },
      // sneaking up behind Kamiel: every time he turns around, they freeze and look the other way
      sluipen: { long: true, run: function* () {
        const names = PETS.filter(p => !(cfg.off || []).includes(p)).slice(0, 4); if (!names.length) return;
        const side = kface() > 0 ? -1 : 1;   // they come from behind him
        kam.face = -side;
        const gang = names.map((n, i) => { const a = pet(n, side); a.cx += side * i * 60; return a; });
        let dist = W / 2 + 60;
        for (let round = 0; round < 4; round++) {
          dist -= 85;
          yield* par(...gang.map((a, i) => (function* () { a.rate = 3; yield* petTo(a, kx() + side * (dist + i * 55), 40); })()));
          yield* wait(.5 + rnd());
          kam.face = side; kam.eyes = 'groot'; emote('?', 1);
          gang.forEach(a => { hold(a, a.pet === 'dobby' ? 'stand' : 'sit'); a.face = side; });   // innocent
          yield* wait(1.6); kam.eyes = ''; emote('dots', 1.2); yield* wait(1); kam.face = -side; gang.forEach(a => hold(a, null));
        }
        // got him
        yield* par(...gang.map((a, i) => petJump(a, 30, .4, kx() + side * (40 + i * 30))));
        kam.eyes = 'groot'; emote('!', 1.2); yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 60; }); kam.y = 0;
        kam.face = side; emote('hearts', 2); gang.forEach(a => emote('hearts', 2, a)); kam.eyes = 'blij'; yield* wait(2.5);
        yield* par(...gang.map(a => petLeave(a, side, PET[a.pet].run))); kam.eyes = '';
      } },

      /* ---------- feast days ---------- */
      // your days as a couple (and Valentine): the gang gathers, a giant heart balloon rises, heart fireworks
      liefdesfeest: { fest: ['liefde', 'valentijn'], long: true, run: function* () {
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => pet(n, i % 2 ? -1 : 1));
        yield* par(...gang.map((a, i) => petTo(a, kx() + (i - 2) * 70 + (i >= 2 ? 80 : -80), PET[a.pet].run)));
        gang.forEach(a => { hold(a, a.pet === 'dobby' ? 'up' : 'sit'); a.face = a.cx < kx() ? 1 : -1; });
        kam.blush = true; kam.eyes = 'blij';
        const HB = { y: FEET + 60, s: 0 };
        fx('back', 0, (g) => { if (HB.s <= 0) return; const x = kx() + kface() * -180, y = HB.y, s = HB.s * (1 + Math.sin(cur.t * 3) * .03);
          g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 40 * s); g.quadraticCurveTo(x + 12, y + 90 * s, x - 4, FEET); g.stroke();
          g.fillStyle = '#ff2f6e'; g.beginPath(); g.moveTo(x, y + 40 * s); g.bezierCurveTo(x - 70 * s, y - 5 * s, x - 45 * s, y - 60 * s, x, y - 30 * s); g.bezierCurveTo(x + 45 * s, y - 60 * s, x + 70 * s, y - 5 * s, x, y + 40 * s); g.fill();
          g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(x - 22 * s, y - 28 * s, 9 * s, 14 * s, -.5, 0, 7); g.fill(); });
        yield* tween(4, p => { HB.s = ez(Math.min(1, p * 2)); HB.y = lerp(FEET + 40, 230, ez(p)); });
        emote('hearts', 3); gang.forEach(a => emote('hearts', 3, a));
        const bursts = [];
        fx('screen', 0, (g) => {
          if (rnd() < .05 && bursts.length < 5) bursts.push({ x: 120 + rnd() * (W - 240), y: 60 + rnd() * 140, t0: cur.t });
          for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i], a = cur.t - b.t0; if (a > 2.4) { bursts.splice(i, 1); continue; }
            g.fillStyle = `rgba(255,${90 + (i * 40) % 120},${160 + (i * 30) % 80},${Math.max(0, 1 - a / 2.4)})`;
            for (let k = 0; k < 32; k++) { const an = k / 32 * Math.PI * 2, dx = Math.pow(Math.sin(an), 3), dy = -(13 * Math.cos(an) - 5 * Math.cos(2 * an) - 2 * Math.cos(3 * an) - Math.cos(4 * an)) / 16, r = 24 + a * 80;
              g.fillRect(b.x + dx * r - 2, b.y + dy * r + a * a * 12 - 2, 5, 5); } }
        });
        for (let k = 0; k < 4; k++) { yield* wait(2.5); yield* par(hop(24, .4), ...gang.map(a => petJump(a, 14, .35))); }
        yield* tween(3, p => { HB.y = lerp(230, -120, ez(p)); });
        HB.s = 0; kam.blush = false; kam.eyes = '';
        yield* par(...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)));
      } },
      // the birthday cake: everyone comes, Kamiel blows out the candles
      taart: { fest: ['verjaardag', 'liefde'], long: true, run: function* () {
        const f = kface(), cx = kx() + f * 110;
        let lit = 5, cakeOn = 0;
        fx('front', 0, (g) => {
          if (cakeOn <= 0) return; g.globalAlpha = cakeOn; const y = FEET + 6;
          g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(cx, y + 2, 50, 7, 0, 0, 7); g.fill();
          g.fillStyle = '#f7c6d9'; g.fillRect(cx - 44, y - 30, 88, 30); g.fillStyle = '#ffffff'; g.fillRect(cx - 44, y - 34, 88, 6);
          g.fillStyle = '#f4a3c0'; g.fillRect(cx - 30, y - 54, 60, 20); g.fillStyle = '#fff'; g.fillRect(cx - 30, y - 57, 60, 5);
          for (let k = 0; k < 9; k++) { g.fillStyle = ['#ff3d8b', '#3db8ff', '#ffd23f'][k % 3]; g.fillRect(cx - 40 + k * 10, y - 20, 4, 4); }
          for (let k = 0; k < 5; k++) { const x = cx - 22 + k * 11; g.fillStyle = ['#7ee0a0', '#3db8ff', '#ffd23f', '#ff3d8b', '#b98cff'][k]; g.fillRect(x - 2, y - 72, 4, 15);
            if (k < lit) { const fl = Math.sin(cur.t * 20 + k) * 1.5; g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(x, y - 78 + fl * .3, 3, 6 + fl, 0, 0, 7); g.fill(); g.fillStyle = '#fff6c0'; g.fillRect(x - 1, y - 78, 2, 4); } }
          g.globalAlpha = 1;
        });
        yield* tween(1, p => { cakeOn = p; });
        kam.eyes = 'groot'; emote('!', 1.2); kam.face = f; yield* wait(1.2); kam.eyes = 'blij'; emote('hearts', 2);
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => pet(n, i % 2 ? -1 : 1));
        yield* par(...gang.map((a, i) => petTo(a, cx + (i - 2) * 58 + (i >= 2 ? 40 : -40), PET[a.pet].run)));
        gang.forEach(a => { hold(a, a.pet === 'dobby' ? 'up' : 'sit'); a.face = a.cx < cx ? 1 : -1; });
        yield* wait(1.5);
        for (let k = 0; k < 4; k++) { gang.forEach(a => a.lift = (k % 2) * 6); yield* wait(.5); }   // a little song, they bob along
        gang.forEach(a => { a.lift = 0; });
        // blow!
        kam.head = .12; kam.mouth = .7;
        particles('front', { until: cur.t + 2, emit: (ps) => { const m = kp(20, 395); ps.push(P({ x: m.x, y: m.y, vx: f * (180 + rnd() * 80), vy: (rnd() - .5) * 40, life: .6 })); },
          draw: (g, p, tt) => { g.fillStyle = `rgba(255,255,255,${.6 * (1 - tt)})`; g.fillRect(p.x, p.y, 6, 2); } });
        for (let k = 0; k < 5; k++) { yield* wait(.35); lit--; }
        kam.mouth = 0; kam.head = 0;
        particles('screen', { until: cur.t + .1, emit: (ps) => { for (let k = 0; k < 60; k++) ps.push(P({ x: cx, y: FEET - 80, vx: (rnd() - .5) * 500, vy: -200 - rnd() * 300, grav: 500, life: 2, c: k % 4 })); },
          draw: (g, p, tt) => { g.fillStyle = ['#ff3d8b', '#3db8ff', '#ffd23f', '#7ee0a0'][p.c]; g.globalAlpha = 1 - tt; g.fillRect(p.x, p.y, 6, 3); g.globalAlpha = 1; } });
        gang.forEach(a => emote('hearts', 2.5, a)); emote('hearts', 2.5);
        for (let k = 0; k < 2; k++) yield* par(hop(36, .45), ...gang.map(a => petJump(a, 22, .4)));
        yield* wait(2);
        yield* par(...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)), tween(1.5, p => { cakeOn = 1 - p; }));
        kam.eyes = '';
      } },
      // Halloween: a ghost! (it is Heidi under a sheet, which is to say: Heidi)
      spook: { fest: ['halloween'], run: function* () {
        const side = rnd() < .5 ? -1 : 1, g0 = actor({ cx: W / 2 + side * (W / 2 + 140), s: .86, set: 'heidi', face: -side, alpha: .5, eyes: 'groot' });
        const wit = pet(pick(['snoet', 'pippa', 'wifi']), -side); wit.cx = kx() - side * 160; hold(wit, 'sit'); wit.face = side;
        yield* tween(5, p => { g0.cx = lerp(W / 2 + side * (W / 2 + 140), kx() + side * 140, ez(p)); g0.feet = FEET - 30 - Math.sin(p * 9) * 10; g0.r = Math.sin(p * 7) * .06; });
        kam.eyes = 'groot'; emote('!', 1.5); emote('!', 1.2, wit); yield* shiver(1.5, 5);
        hold(wit, null); emote('sweat', 2, wit); yield* petTo(wit, W / 2 - side * (W / 2 + 90), PET[wit.pet].run * 2.5);
        yield* tween(2, p => { g0.feet = FEET - 30 - Math.sin(p * 9) * 10; g0.cx = lerp(kx() + side * 140, kx() + side * 80, p); });
        // she trips over her own sheet
        yield* tween(.5, p => { g0.r = side * .6 * p; g0.feet = FEET - 30 + 30 * p; });
        g0.alpha = 1; g0.eyes = 'vies'; emote('angry', 2, g0); kam.eyes = ''; emote('?', 2);
        yield* wait(1.5); g0.r = 0; emote('dots', 2); yield* wait(1.5);
        yield* actorTo(g0, W / 2 + side * (W / 2 + 160), 60);
      } },
      // Christmas: a sleigh through the sky, pulled by the housemates, with Heidi in it (of course)
      slee: { fest: ['kerst'], run: function* () {
        const d = rnd() < .5 ? -1 : 1, crew = PETS.filter(p => !(cfg.off || []).includes(p)).map(n => pet(n, -d));
        const sl = actor({ cx: 0, s: .32, set: 'heidi', face: d, eyes: 'blij', layer: 'front' });
        const slSeed = rnd() * 500;
        crew.forEach(a => { a.s *= .45; a.layer = 'front'; a.pose = 'jump'; a.lockPose = true; a.face = d; });
        kam.face = d; kam.head = -.22; emote('?', 2);
        fx('front', 0, (g) => { g.fillStyle = '#b8202a'; g.fillRect(sl.cx - 26, sl.feet - 6, 52, 14); g.fillStyle = '#e8c46a'; g.fillRect(sl.cx - 30, sl.feet + 8, 60, 3); });
        const trail = particles('front', { until: cur.t + 12, emit: (ps) => { if (rnd() < .6) ps.push(P({ x: sl.cx - d * 30, y: sl.feet, vx: -d * 20, vy: 10, life: 1.2 })); },
          draw: (g, p, tt) => { g.fillStyle = `rgba(255,240,150,${1 - tt})`; g.fillRect(p.x, p.y, 3, 3); } });
        yield* tween(10, p => {
          const x = lerp(-d * (W / 2 + 260), d * (W / 2 + 420), p) + W / 2, y = 150 + (nz(slSeed + p * 3) - .5) * 90;
          sl.cx = x; sl.feet = y;
          crew.forEach((a, i) => { a.cx = x + d * (60 + i * 40); a.feet = y + 6 + (nz(slSeed + 50 + i * 7 + cur.t * 2.2) - .5) * 8; a.lift = 0; });
        });
        kam.eyes = 'blij'; emote('sparks', 2); kam.head = 0; yield* wait(2); kam.eyes = '';
        crew.forEach(a => { a.alpha = 0; }); sl.alpha = 0; stop(trail);
      } },
      // Easter: Dobby hops through with a basket and hides eggs (go and find them on the tablet)
      eieren: { fest: ['pasen'], run: function* () {
        const side = rnd() < .5 ? -1 : 1, d = pet('dobby', side);
        const bask = fx('front', 0, (g) => { const n = A.petPoint(d, 'nose'); g.fillStyle = '#b07a3a'; g.fillRect(n.x - 9, n.y + 4, 18, 10); g.strokeStyle = '#7a4a1a'; g.lineWidth = 2; g.beginPath(); g.arc(n.x, n.y + 4, 9, Math.PI, 0); g.stroke();
          ['#ff8ac1', '#8ad0ff', '#ffe066'].forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.ellipse(n.x - 5 + k * 5, n.y + 3, 3, 4, 0, 0, 7); g.fill(); }); });
        for (let k = 0; k < 6; k++) {
          const x = lerp(W / 2 + side * (W / 2 + 40), W / 2 - side * (W / 2 + 60), (k + 1) / 7);
          yield* petJump(d, 26, .45, x); hold(d, 'down'); emote('sparks', .8, d); yield* wait(.5); hold(d, null);
          if (k === 2) { kam.face = d.cx > kx() ? 1 : -1; emote('?', 1.5); }
        }
        stop(bask); yield* petLeave(d, -side, 60);
        kam.head = .15; emote('dots', 2); yield* wait(2); kam.head = 0;
      } },
      // New Year: the big fireworks, everybody looks up
      vuurwerkfeest: { fest: ['nieuwjaar'], long: true, run: function* () {
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => pet(n, i % 2 ? -1 : 1));
        yield* par(...gang.map((a, i) => petTo(a, W / 2 + (i - 2) * 120 + (i >= 2 ? 80 : -80), PET[a.pet].run)));
        gang.forEach(a => { hold(a, a.pet === 'dobby' ? 'up' : 'sit'); a.r = a.face > 0 ? -.2 : .2; });
        kam.head = -.25; kam.eyes = 'groot';
        const bursts = [];
        fx('screen', 0, (g) => {
          if (rnd() < .06 && bursts.length < 6) bursts.push({ x: 120 + rnd() * (W - 240), y: 60 + rnd() * 150, t0: cur.t, hue: Math.floor(rnd() * 360), heart: rnd() < .2 });
          for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i], a = cur.t - b.t0; if (a > 2.6) { bursts.splice(i, 1); continue; }
            g.fillStyle = `hsla(${b.hue},95%,70%,${Math.max(0, 1 - a / 2.6)})`;
            for (let k = 0; k < 36; k++) { const an = k / 36 * Math.PI * 2; let dx = Math.cos(an), dy = Math.sin(an);
              if (b.heart) { dx = 16 * Math.pow(Math.sin(an), 3) / 16; dy = -(13 * Math.cos(an) - 5 * Math.cos(2 * an) - 2 * Math.cos(3 * an) - Math.cos(4 * an)) / 16; }
              const r = 24 + a * 90; g.fillRect(b.x + dx * r - 2, b.y + dy * r + a * a * 14 - 2, 5, 5); } }
        });
        for (let k = 0; k < 6; k++) { yield* wait(3); if (k % 2) { emote('hearts', 1.5); gang.forEach(a => emote(pick(['heart', 'sparks', '!']), 1.2, a)); } }
        kam.eyes = 'blij'; kam.head = 0; gang.forEach(a => { a.r = 0; hold(a, null); });
        yield* par(...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)));
        kam.eyes = '';
      } },
      // Valentine: Kamiel is in love with Heidi. Heidi is not.
      valentijn: { fest: ['valentijn'], run: function* () {
        const side = rnd() < .5 ? -1 : 1, h = actor({ cx: W / 2 + side * (W / 2 + 130), s: .86, set: 'heidi', face: -side, eyes: '' });
        yield* actorTo(h, kx() + side * 170, 55); h.face = -side;
        kam.face = side; kam.eyes = 'groot'; kam.blush = true; emote('hearts', 3); yield* wait(2.5);
        h.eyes = 'vies'; emote('dots', 2, h); yield* wait(1.5); h.face = side; emote('angry', 1.2, h);
        yield* actorTo(h, W / 2 + side * (W / 2 + 150), 70);
        kam.blush = false; kam.eyes = 'triest'; emote('tears', 3); yield* wait(3);
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => pet(n, i % 2 ? -1 : 1));
        yield* par(...gang.map((a, i) => petTo(a, kx() + (i - 2) * 50 + (i >= 2 ? 70 : -70), PET[a.pet].run)));
        gang.forEach(a => { a.face = a.cx < kx() ? 1 : -1; emote('heart', 2, a); });
        kam.eyes = 'blij'; emote('hearts', 2.5); yield* wait(2.5);
        yield* par(...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)));
        kam.eyes = '';
      } },
      // Sinterklaas: it rains pepernoten, and everybody tries to catch them
      pepernoten: { fest: ['sinterklaas'], run: function* () {
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((n, i) => pet(n, i % 2 ? -1 : 1));
        const nuts = particles('front', { until: cur.t + 14, emit: (ps) => { if (rnd() < .5) ps.push(P({ x: 60 + rnd() * (W - 120), y: -10, vy: 160 + rnd() * 80, vx: (rnd() - .5) * 20, life: 3.4 })); },
          draw: (g, p) => { if (p.y > FEET + 4) { p.vy = 0; p.vx = 0; } g.fillStyle = '#9a5a2a'; g.beginPath(); g.arc(p.x, Math.min(p.y, FEET + 4), 4, 0, 7); g.fill(); } });
        kam.head = -.2; kam.mouth = .6; emote('!', 1.2);
        yield* par(...gang.map((a, i) => (function* () { yield* petTo(a, 120 + i * (W - 240) / 4, PET[a.pet].run); for (let k = 0; k < 5; k++) { hold(a, 'down'); yield* wait(.6); hold(a, null); yield* petJump(a, 14, .3, a.cx + (rnd() - .5) * 60); } })(),
          (function* () { for (let k = 0; k < 8; k++) { yield* walkTo((rnd() - .5) * 300, 140, 12); yield* hop(20, .3); } })()));
        kam.mouth = 0; kam.head = 0; kam.eyes = 'blij'; emote('hearts', 2); gang.forEach(a => emote('heart', 1.4, a)); yield* wait(2); stop(nuts);
        yield* par(walkTo(0, 70), ...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)));
        kam.eyes = '';
      } },
      /* ---------- Ghent, Belgium and Kamiel's own birthday ---------- */
      // Kamiel's birthday: the whole gang, a cake with a candle for every year... and Heidi, who wants that cake
      kamielfeest: { fest: ['kamiel'], long: true, max: 200, run: function* () {
        const F = A.festival ? A.festival() || {} : {}, age = Math.max(1, F.age || 1), n = Math.min(age, 9);
        const f = kface(), side = -f;   // Heidi comes from behind him
        const C = { x: kx() + f * 120, y: FEET + 6, s: 1, on: 0, tilt: 0, dent: 0, lit: n, cream: 0 };
        fx('front', 0, (g) => {
          if (C.on <= 0) return; const s = C.s, x = C.x, y = C.y;
          g.save(); g.globalAlpha = C.on; g.translate(x, y); g.rotate(C.tilt); g.scale(s, s);
          g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(0, 2, 56, 7, 0, 0, 7); g.fill();
          g.fillStyle = '#8a5a3a'; g.fillRect(-50, -36, 100, 36); g.fillStyle = '#fff4e0'; g.fillRect(-50, -40, 100, 7);
          for (let k = 0; k < 10; k++) { g.fillStyle = '#fff4e0'; g.fillRect(-48 + k * 10, -34, 5, 4 + (k % 3) * 3); }
          if (!C.dent) { g.fillStyle = '#ffd23f'; g.fillRect(-34, -64, 68, 24); g.fillStyle = '#fff'; g.fillRect(-34, -67, 68, 5); }
          else {   // a bite out of the top (Heidi)
            g.fillStyle = '#ffd23f'; g.fillRect(-34, -64, 52, 24); g.fillRect(18, -52, 16, 12); g.fillStyle = '#fff'; g.fillRect(-34, -67, 52, 5);
            g.fillStyle = '#e8b830'; g.fillRect(18, -55, 16, 3); g.fillRect(18, -64, 3, 9); g.fillStyle = '#fff'; g.fillRect(22, -49, 3, 3); g.fillRect(28, -46, 2, 2); }
          for (let k = 0; k < 9; k++) { g.fillStyle = ['#ff3d8b', '#3db8ff', '#7ee0a0'][k % 3]; g.fillRect(-44 + k * 11, -22, 5, 5); }
          // the number on a little flag
          g.fillStyle = '#5a3a1a'; g.fillRect(-32, -100, 2, 34); g.fillStyle = '#ff3d8b'; g.fillRect(-54, -100, 22, 15);
          g.font = 'bold 18px VT323, monospace'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(age), -43, -92);
          for (let k = 0; k < n; k++) { const cx = n > 1 ? -22 + k * 36 / (n - 1) : -4;
            g.fillStyle = ['#7ee0a0', '#3db8ff', '#ffd23f', '#ff3d8b', '#b98cff'][k % 5]; g.fillRect(cx - 2, -82, 4, 15);
            if (k < C.lit) { const fl = Math.sin(cur.t * 20 + k) * 1.5; g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(cx, -88 + fl * .3, 3, 6 + fl, 0, 0, 7); g.fill(); g.fillStyle = '#fff6c0'; g.fillRect(cx - 1, -88, 2, 4); } }
          g.restore();
        });
        shout('HOERA!', W / 2, 150, 2, '#ff3d8b'); kam.eyes = 'groot'; emote('!', 1.2);
        yield* tween(1, p => { C.on = p; });
        kam.face = f; kam.eyes = 'blij'; emote('hearts', 2); yield* wait(1);
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map((nm, i) => pet(nm, i % 2 ? -1 : 1));
        gang.forEach(a => { a.bday = true; });
        yield* par(...gang.map((a, i) => petTo(a, C.x + (i - 2) * 62 + (i >= 2 ? 60 : -60), PET[a.pet].run)));
        gang.forEach(a => { hold(a, a.pet === 'dobby' ? 'up' : 'sit'); a.face = a.cx < C.x ? 1 : -1; });
        A.log && A.log('event', `Kamiel wordt ${age} jaar!`);
        for (let k = 0; k < 6; k++) { gang.forEach(a => a.lift = (k % 2) * 6); if (k % 2) emote('notes', 1, gang[k % gang.length]); yield* wait(.5); }
        gang.forEach(a => { a.lift = 0; });
        // ...and there she is, creeping in from behind
        const h = actor({ cx: W / 2 + side * (W / 2 + 130), s: .86, set: 'heidi', face: -side, eyes: 'vies', layer: 'front' });
        kam.head = .12; kam.mouth = .5; kam.eyes = 'dicht';   // he's making a wish
        yield* actorTo(h, C.x + side * 60, 38); h.face = -side;
        emote('!', 1, gang[0]);
        // grab!
        let held = true;
        const carry = fx('front', 0, () => { if (!held) return; const m = A.llamaPoint(h, 560, 470); C.x = m.x; C.y = m.y + 4; C.s = .6; C.tilt = Math.sin(cur.t * 9) * .08; });
        kam.eyes = 'groot'; kam.mouth = 0; kam.head = 0; emote('!?', 2);
        gang.forEach(a => { hold(a, null); emote('!', 1.2, a); });
        h.eyes = 'blij'; yield* wait(.4); h.face = side;
        const dogs = gang.filter(a => DOGS.includes(a.pet)), rest = gang.filter(a => !DOGS.includes(a.pet));
        yield* par(actorTo(h, W / 2 + side * (W / 2 + 160), 150),
          (function* () { yield* wait(.5); yield* par(...dogs.map(a => petTo(a, W / 2 + side * (W / 2 + 100), PET[a.pet].run * 2.2))); })(),
          (function* () { kam.eyes = 'triest'; emote('tears', 3); yield* wait(3); })());
        rest.forEach(a => { a.face = side; });
        shout('WAF! WAF!', side > 0 ? W - 120 : 120, FEET - 160, 1.4, '#fff'); yield* wait(1.2);
        shout('BOEM!', side > 0 ? W - 90 : 90, FEET - 120, 1.2, '#ffd23f'); yield* shiver(.6, 3); yield* wait(1);
        // back she comes, the other way, full of cream, with the dogs on her heels
        C.cream = 1; h.eyes = 'vies'; h.face = -side;
        const creamFx = fx('front', 0, (g) => { if (!C.cream || h.alpha <= 0) return; g.fillStyle = '#fffaf0'; [[40, 330, 12], [80, 300, 9], [20, 370, 8], [120, 260, 7]].forEach(([fx0, fy0, r]) => { const q = A.llamaPoint(h, fx0, fy0); g.beginPath(); g.arc(q.x, q.y, r, 0, 7); g.fill(); }); });
        dogs.forEach(a => { a.cx = W / 2 + side * (W / 2 + 60); });
        yield* par(actorTo(h, kx() + f * 90, 160),
          ...dogs.map((a, i) => (function* () { yield* wait(.4 + i * .3); yield* petTo(a, kx() + side * (70 + i * 40), PET[a.pet].run * 2); })()));
        // she drops it (with a bite out of it) and runs off
        held = false; stop(carry); C.s = 1; C.tilt = side * .08; C.dent = 1;
        yield* tween(.45, p => { C.x = lerp(C.x, kx() + f * 120, p); C.y = lerp(C.y, FEET + 6, ez(p)); });
        emote('angry', 1.5, h); yield* actorTo(h, W / 2 - side * (W / 2 + 160), 170); h.alpha = 0; stop(creamFx);
        dogs.forEach(a => { a.face = a.cx < C.x ? 1 : -1; hold(a, 'sit'); emote('heart', 1.5, a); });
        rest.forEach(a => { a.face = a.cx < C.x ? 1 : -1; hold(a, a.pet === 'dobby' ? 'up' : 'sit'); });
        kam.face = f; kam.eyes = 'blij'; emote('hearts', 1.5); yield* wait(1.2);
        // blow!
        kam.head = .12; kam.mouth = .7;
        particles('front', { until: cur.t + 2, emit: (ps) => { const m = kp(20, 395); ps.push(P({ x: m.x, y: m.y, vx: f * (180 + rnd() * 80), vy: (rnd() - .5) * 40, life: .6 })); },
          draw: (g, p, tt) => { g.fillStyle = `rgba(255,255,255,${.6 * (1 - tt)})`; g.fillRect(p.x, p.y, 6, 2); } });
        while (C.lit > 0) { yield* wait(1.6 / n); C.lit--; }
        kam.mouth = 0; kam.head = 0;
        particles('screen', { until: cur.t + .1, emit: (ps) => { for (let k = 0; k < 90; k++) ps.push(P({ x: C.x, y: FEET - 90, vx: (rnd() - .5) * 600, vy: -220 - rnd() * 320, grav: 500, life: 2.2, c: k % 4 })); },
          draw: (g, p, tt) => { g.fillStyle = ['#ff3d8b', '#3db8ff', '#ffd23f', '#7ee0a0'][p.c]; g.globalAlpha = 1 - tt; g.fillRect(p.x, p.y, 6, 3); g.globalAlpha = 1; } });
        shout(age + ' JAAR!', W / 2, 140, 2.4, '#ffd23f');
        gang.forEach(a => emote('hearts', 2.5, a)); emote('hearts', 2.5);
        for (let k = 0; k < 3; k++) yield* par(hop(36, .45), ...gang.map(a => petJump(a, 22, .4)));
        yield* wait(2);
        yield* par(...gang.map(a => petLeave(a, a.cx < W / 2 ? -1 : 1, PET[a.pet].run)), tween(1.5, p => { C.on = 1 - p; }));
        kam.eyes = '';
      } },
      // Gentse Feesten: a little lantern parade, everyone with a paper lantern on a stick
      lampionstoet: { fest: ['gentsefeesten'], run: function* () {
        const d = rnd() < .5 ? -1 : 1, gang = PETS.filter(p => !(cfg.off || []).includes(p)).map(nm => pet(nm, -d));
        gang.forEach((a, i) => { a.cx = W / 2 - d * (W / 2 + 70 + i * 85); a.face = d; });
        const cols = ['#ff5a3c', '#ffb02e', '#ff3d8b', '#ffd84a', '#ff7a2e', '#e8463a'];
        const lant = (g, x, y, c, k) => { const sw = Math.sin(cur.t * 3 + k) * 4, lx = x + 18 * d + sw, ly = y - 44;
          g.strokeStyle = '#5a3a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 * d, y - 54); g.stroke();
          g.strokeStyle = 'rgba(40,30,30,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 18 * d, y - 54); g.lineTo(lx, ly - 8); g.stroke();
          const gl = g.createRadialGradient(lx, ly + 4, 1, lx, ly + 4, 34); gl.addColorStop(0, 'rgba(255,200,110,.45)'); gl.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gl; g.beginPath(); g.arc(lx, ly + 4, 34, 0, 7); g.fill();
          g.fillStyle = c; g.beginPath(); g.ellipse(lx, ly + 4, 10, 12, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,190,.55)'; g.beginPath(); g.ellipse(lx, ly + 4, 5, 9, 0, 0, 7); g.fill();
          g.fillStyle = '#3a2a20'; g.fillRect(lx - 5, ly - 9, 10, 3); g.fillRect(lx - 5, ly + 15, 10, 3); };
        fx('screen', 0, (g) => { gang.forEach((a, i) => { if (a.alpha <= 0) return; const h = A.petPoint(a, 'head'); lant(g, h.x, h.y - 2, cols[i % cols.length], i); });
          const m = kp(40, 420); lant(g, m.x, m.y, '#ffd23f', 9); });
        kam.face = d; kam.eyes = 'blij'; emote('sparks', 1.6);
        yield* par(...gang.map((a, i) => petTo(a, W / 2 + d * (W / 2 + 90 + (4 - i) * 10), 42)),
          (function* () { yield* wait(3); yield* walkTo(d * 120, 32, 4); yield* wait(4); yield* walkTo(d * 220, 32, 4); kam.face = -d; emote('hearts', 2); yield* wait(2); yield* walkTo(0, 40); })());
        gang.forEach(a => { a.alpha = 0; });
        kam.eyes = '';
      } },
      // Gentse Feesten: a smoutebollen cart; powdered sugar everywhere, and a sneeze
      smoutebollen: { fest: ['gentsefeesten'], run: function* () {
        const side = rnd() < .5 ? -1 : 1, CART = { x: W / 2 + side * (W / 2 + 120) }, stop0 = kx() + side * 190;
        fx('back', 0, (g) => { const x = CART.x, y = FEET + 2;
          g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y, 80, 8, 0, 0, 7); g.fill();
          g.fillStyle = '#f2ece0'; g.fillRect(x - 70, y - 70, 140, 58); g.fillStyle = '#d9cfbf'; g.fillRect(x - 70, y - 20, 140, 8);
          g.fillStyle = '#5a3a1a'; g.fillRect(x - 66, y - 120, 5, 50); g.fillRect(x + 61, y - 120, 5, 50);
          for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#ffffff' : '#e8463a'; g.fillRect(x - 78 + k * 19.5, y - 134, 19.5, 18); g.beginPath(); g.arc(x - 68 + k * 19.5, y - 116, 9.75, 0, Math.PI); g.fill(); }
          g.font = 'bold 17px VT323, monospace'; g.fillStyle = '#b8352a'; g.textAlign = 'center'; g.fillText('SMOUTEBOLLEN', x, y - 46);
          for (let k = 0; k < 7; k++) { g.fillStyle = '#c98a3b'; g.beginPath(); g.arc(x - 36 + k * 12, y - 62 - (k % 2) * 4, 6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 38 + k * 12, y - 68 - (k % 2) * 4, 4, 2); }
          for (const wx of [-50, 50]) { g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(x + wx, y - 8, 10, 0, 7); g.fill(); g.fillStyle = '#888'; g.beginPath(); g.arc(x + wx, y - 8, 3, 0, 7); g.fill(); } });
        kam.face = side; emote('!', 1.2);
        yield* tween(4, p => { CART.x = lerp(W / 2 + side * (W / 2 + 120), stop0, ez(p)); });
        kam.eyes = 'groot'; emote('hearts', 1.6); yield* walkTo(kam.x + side * 60, 60); kam.face = side; yield* wait(.8);
        let cone = 1, nose = 0;
        const c1 = prop('front', (g) => { if (!cone) return; const m = kp(40, 420), x = m.x + kface() * 10, y = m.y + 4;
          g.fillStyle = '#f2ece0'; g.beginPath(); g.moveTo(x - 12, y - 4); g.lineTo(x + 12, y - 4); g.lineTo(x, y + 22); g.closePath(); g.fill();
          for (let k = 0; k < Math.ceil(4 * cone); k++) { g.fillStyle = '#c98a3b'; g.beginPath(); g.arc(x - 7 + (k % 3) * 7, y - 6 - Math.floor(k / 3) * 6, 5, 0, 7); g.fill(); }
          g.fillStyle = '#fff'; g.fillRect(x - 10, y - 10, 20, 2); });
        const n1 = prop('front', (g) => { if (!nose) return; const q = kp(10, 340); g.fillStyle = `rgba(255,255,255,${nose})`; g.beginPath(); g.arc(q.x, q.y, 9, 0, 7); g.fill(); g.beginPath(); g.arc(q.x + 7, q.y + 4, 6, 0, 7); g.fill(); });
        for (let k = 0; k < 4; k++) { kam.head = .14; kam.mouth = .6; yield* wait(.5); kam.mouth = 0; kam.head = 0; cone = Math.max(.01, 1 - (k + 1) / 4); nose = Math.min(1, nose + .3); yield* wait(.7); }
        cone = 0; kam.eyes = 'blij'; emote('hearts', 1.4); yield* wait(1);
        kam.eyes = 'dicht'; kam.head = -.15; yield* wait(.8); kam.head = -.25; yield* wait(.5);
        kam.head = .2; shout('HATSJOE!', kx(), FEET - 300, 1.4, '#fff');
        particles('front', { until: cur.t + .2, emit: (ps) => { const q = kp(10, 340); for (let k = 0; k < 12; k++) ps.push(P({ x: q.x, y: q.y, vx: kface() * (60 + rnd() * 220), vy: (rnd() - .6) * 120, life: 1.6 })); },
          draw: (g, p, tt) => { g.fillStyle = `rgba(255,255,255,${.85 * (1 - tt)})`; const r = 6 + 22 * tt; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); } });
        nose = 0; yield* shiver(.4, 3); kam.head = 0; kam.eyes = ''; emote('dots', 1.6); yield* wait(1.8);
        stop(c1); stop(n1);
        yield* tween(4, p => { CART.x = lerp(stop0, W / 2 + side * (W / 2 + 150), ez(p)); });
        yield* walkTo(0, 55);
      } },
      // carnival: a parade with drums, confetti, the whole gang in hats, and Heidi on a float as the carnival princess
      stoet: { fest: ['carnaval'], long: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1, gang = PETS.filter(p => !(cfg.off || []).includes(p)).map(nm => pet(nm, -d));
        gang.forEach((a, i) => { a.cx = W / 2 - d * (W / 2 + 80 + i * 80); a.face = d; a.bday = true; });
        const h = actor({ cx: W / 2 - d * (W / 2 + 560), s: .78, set: 'heidi', face: d, eyes: 'blij', outfit: ['kroon'], feet: FEET - 52 });
        fx('front', 0, (g) => { if (h.alpha <= 0) return; const x = h.cx, y = FEET + 2;
          g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y, 130, 9, 0, 0, 7); g.fill();
          g.fillStyle = '#9d4edd'; g.fillRect(x - 120, y - 54, 240, 40);
          for (let k = 0; k < 12; k++) { g.fillStyle = ['#ff2a6d', '#05d9e8', '#ffe600', '#00c853'][k % 4]; g.beginPath(); g.moveTo(x - 120 + k * 20, y - 54); g.lineTo(x - 100 + k * 20, y - 54); g.lineTo(x - 110 + k * 20, y - 34); g.closePath(); g.fill(); }
          g.font = 'bold 18px VT323, monospace'; g.fillStyle = '#ffe600'; g.textAlign = 'center'; g.fillText('PRINSES HEIDI', x, y - 22);
          for (const wx of [-90, 90]) { g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(x + wx, y - 10, 12, 0, 7); g.fill(); g.fillStyle = '#ffe600'; g.beginPath(); g.arc(x + wx, y - 10, 4, 0, 7); g.fill(); } });
        particles('front', { until: cur.t + 30, emit: (ps) => { if (rnd() < .35 && h.cx > -100 && h.cx < W + 100) { const m = A.llamaPoint(h, 100, 300); ps.push(P({ x: m.x, y: m.y, vx: (rnd() - .5) * 160, vy: -120 - rnd() * 100, grav: 160, life: 2.4, c: Math.floor(rnd() * 5) })); } },
          draw: (g, p, tt) => { g.fillStyle = ['#ff2a6d', '#05d9e8', '#ffe600', '#00c853', '#ff7a00'][p.c]; g.globalAlpha = 1 - tt * tt; g.fillRect(p.x, p.y, 5, 3); g.globalAlpha = 1; } });
        let beat = 0;
        const drum = fx('screen', 0, () => { beat += st.dt; if (beat > 1.1) { beat = 0; shout(rnd() < .5 ? 'BOEM!' : 'BOEM BOEM!', 120 + rnd() * (W - 240), 120 + rnd() * 60, .9, ['#ff2a6d', '#05d9e8', '#ffe600'][Math.floor(rnd() * 3)]); } });
        kam.face = -d; kam.eyes = 'groot'; emote('!', 1.2);
        yield* par(...gang.map((a, i) => (function* () { yield* petTo(a, W / 2 + d * (W / 2 + 100 + (4 - i) * 10), 55); a.alpha = 0; })()),
          (function* () { yield* tween(26, p => { h.cx = lerp(W / 2 - d * (W / 2 + 560), W / 2 + d * (W / 2 + 200), p); h.feet = FEET - 52 + Math.abs(Math.sin(p * 60)) * -3; if (Math.abs(h.cx - kx()) < 200) h.face = kx() < h.cx ? -1 : 1; else h.face = d; }); h.alpha = 0; })(),
          (function* () { yield* wait(5); kam.eyes = 'blij'; for (let k = 0; k < 9; k++) { yield* hop(26, .35); yield* wait(.75); if (k === 4) emote('hearts', 2); } kam.face = d; emote('notes', 3); yield* wait(5); })());
        stop(drum); kam.eyes = '';
      } },
      // 21 July: three little jets draw the flag across the sky, then the gang marches past with tiny flags
      defile: { fest: ['nationale'], long: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1, J = { x: W / 2 - d * (W / 2 + 120) }, trail = [];
        const BE = ['26,26,26', '255,217,12', '239,51,64'];
        const last = [null, null, null];
        fx('screen', 0, (g) => {
          for (let i = trail.length - 1; i >= 0; i--) { const p = trail[i], a = cur.t - p.t0; if (a > 16) { trail.splice(i, 1); continue; }
            const k = Math.max(0, 1 - a / 16); g.fillStyle = `rgba(${BE[p.c]},${.5 * k})`; const r = 6 + a * 1.6; g.beginPath(); g.arc(p.x + p.j * a, p.y + a * 1.5, r, 0, 7); g.fill(); }
          for (let c = 0; c < 3; c++) { const x = J.x - d * c * 34, y = 175 + c * 22, tx = x - d * 30;
            if (x > -80 && x < W + 80) {
              const lx = last[c] === null ? tx : last[c]; for (let q = 0; q <= 1; q += 6 / Math.max(6, Math.abs(tx - lx))) trail.push({ x: lerp(lx, tx, q), y: y + (rnd() - .5) * 2, c, t0: cur.t, j: (rnd() - .5) * 3 }); last[c] = tx;
              g.save(); g.translate(x, y); g.scale(d * 1.5, 1.5); g.fillStyle = '#c9ced8'; g.fillRect(-20, -3, 36, 6); g.fillRect(-4, -12, 10, 24); g.fillRect(-20, -9, 6, 6); g.fillStyle = '#5a6b8a'; g.fillRect(10, -2, 6, 3); g.restore(); } }
        });
        kam.head = -.25; kam.eyes = 'groot'; kam.face = d;
        yield* tween(5, p => { J.x = lerp(W / 2 - d * (W / 2 + 120), W / 2 + d * (W / 2 + 200), p); });
        emote('!', 1.2); kam.eyes = 'blij'; yield* wait(1.5); kam.head = 0;
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map(nm => pet(nm, -d));
        gang.forEach((a, i) => { a.cx = W / 2 - d * (W / 2 + 70 + i * 75); a.face = d; });
        const flag = (g, x, y, k) => { const w = Math.sin(cur.t * 6 + k) * 2; g.fillStyle = '#5a3a1a'; g.fillRect(x - 1, y - 40, 2, 40);
          ['#1a1a1a', '#ffd90c', '#ef3340'].forEach((c, j) => { g.fillStyle = c; g.fillRect(x + 1 + j * 6, y - 40 + (j ? w * j * .4 : 0), 6, 14); }); };
        fx('front', 0, (g) => { gang.forEach((a, i) => { if (a.alpha <= 0) return; const h = A.petPoint(a, 'head'); flag(g, h.x - d * 6, h.y - 2, i); }); const m = kp(40, 420); flag(g, m.x, m.y, 7); });
        yield* par(...gang.map((a, i) => (function* () { a.rate = 12; yield* petTo(a, W / 2 + d * (W / 2 + 90), 50); a.alpha = 0; })()),
          (function* () { yield* wait(2); for (let k = 0; k < 6; k++) { yield* hop(14, .3); yield* wait(1.1); } emote('hearts', 2); yield* wait(2); })());
        kam.eyes = '';
      } },
      // the first school day: the bell, a school bag, and the whole class off to school
      boekentas: { fest: ['schooldag'], run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        shout('TRRRING!', W / 2, 140, 1.6, '#ffd23f'); kam.eyes = 'groot'; emote('!', 1.4); yield* shiver(.5, 2); yield* wait(1);
        let bag = 0;
        prop('front', (g) => { if (bag <= 0) return; const b = back(600), x = b.x, y = b.y - 12; g.globalAlpha = bag;
          g.fillStyle = '#2f6fd6'; g.fillRect(x - 34, y, 68, 54); g.fillStyle = '#2558ad'; g.fillRect(x - 34, y, 68, 16); g.fillStyle = '#ffd23f'; g.fillRect(x - 6, y + 12, 12, 8);
          g.fillStyle = '#e8463a'; g.fillRect(x - 26, y + 30, 18, 14); g.globalAlpha = 1; });
        particles('front', { until: cur.t + .1, emit: (ps) => { const b = back(600); for (let k = 0; k < 14; k++) ps.push(P({ x: b.x, y: b.y, vx: (rnd() - .5) * 200, vy: -80 - rnd() * 100, grav: 200, life: .9 })); },
          draw: (g, p, tt) => { g.fillStyle = `rgba(255,240,160,${1 - tt})`; g.fillRect(p.x, p.y, 4, 4); } });
        yield* tween(.6, p => { bag = p; }); kam.eyes = 'blij'; emote('sparks', 1.6); yield* wait(1.2);
        const gang = PETS.filter(p => !(cfg.off || []).includes(p)).map(nm => pet(nm, -d));
        gang.forEach((a, i) => { a.cx = W / 2 - d * (W / 2 + 70 + i * 70); a.face = d; });
        prop('front', (g) => { gang.forEach((a, i) => { if (a.alpha <= 0) return; const h = A.petPoint(a, 'head'), x = a.cx - (h.x - a.cx) * .35, y = (h.y + a.feet) / 2 - 14;
          g.fillStyle = ['#e8463a', '#3fae5a', '#ff8ac1', '#ffd23f', '#9d4edd'][i % 5]; g.fillRect(x - 9, y, 18, 14); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x - 9, y, 18, 4); }); });
        yield* par(...gang.map((a, i) => petTo(a, kx() + d * (80 + i * 46), PET[a.pet].run)));
        gang.forEach(a => { a.face = -d; emote(pick(['heart', '!', 'notes']), 1.2, a); }); kam.face = d; yield* wait(1.5);
        // off to school together... as far as the corner
        gang.forEach(a => { a.face = d; });
        yield* par(walkTo(d * 260, 60), ...gang.map((a, i) => (function* () { yield* wait(i * .25); yield* petTo(a, W / 2 + d * (W / 2 + 90), 60); a.alpha = 0; })()));
        kam.face = d; emote('hearts', 1.6); yield* wait(1.5);
        kam.face = -d; kam.eyes = 'triest'; emote('dots', 2); yield* wait(2);
        yield* walkTo(0, 50); kam.eyes = 'blij'; emote('stars', 2); yield* wait(2.4);
        yield* tween(.6, p => { bag = 1 - p; }); kam.eyes = '';
      } },
      // Sinterklaas rides by on his white horse: Kamiel has put out his shoe with a carrot, the horse eats it, and there's a present in the shoe
      sintpaard: { fest: ['sinterklaas'], max: 110, run: function* () {
        const side = rnd() < .5 ? -1 : 1, f = side, shoeX = kx() + f * 110;
        let shoe = 0, carrot = 1, gift = 0, giftY = 0;
        prop('front', (g) => { if (shoe <= 0) return; g.globalAlpha = shoe; const x = shoeX, y = FEET + 4;
          g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y + 1, 30, 4, 0, 0, 7); g.fill();
          g.fillStyle = '#7a3a1a'; g.fillRect(x - 26, y - 14, 52, 14); g.fillRect(x - 26, y - 30, 20, 18); g.fillStyle = '#5a2a10'; g.fillRect(x - 26, y - 3, 52, 3);
          if (carrot > 0) { g.save(); g.translate(x + 6, y - 16); g.rotate(-.5); g.fillStyle = '#ff8a1c'; g.beginPath(); g.moveTo(0, -5); g.lineTo(30 * carrot, 0); g.lineTo(0, 5); g.closePath(); g.fill(); g.fillStyle = '#3fae5a'; g.fillRect(-8, -4, 8, 3); g.fillRect(-8, 1, 8, 3); g.restore(); }
          if (gift > 0) { const gy = y - 22 - giftY; g.fillStyle = '#e8463a'; g.fillRect(x - 2, gy - 20, 24, 20); g.fillStyle = '#ffd23f'; g.fillRect(x + 8, gy - 20, 4, 20); g.fillRect(x - 2, gy - 12, 24, 4); g.fillRect(x + 4, gy - 26, 6, 6); g.fillRect(x + 12, gy - 26, 6, 6); }
          g.globalAlpha = 1; });
        // first the shoe, with a carrot for the horse
        kam.face = f; yield* walkTo(kam.x + f * 30, 50); kam.head = .2; yield* tween(1, p => { shoe = p; }); kam.head = 0;
        kam.eyes = 'blij'; emote('sparks', 1.6); yield* walkTo(kam.x - f * 80, 50); kam.face = f; yield* wait(1.5);
        kam.head = -.1; emote('dots', 2); yield* wait(2.4); kam.head = 0;
        // there he comes
        const S0 = { x: W / 2 + side * (W / 2 + 160), ph: 0, eat: 0, wave: 0, alpha: 1 };
        fx('back', 0, (g) => { if (S0.alpha > 0) drawSint(g, S0.x, FEET + 2, -side, S0.ph, S0.eat, S0.wave); });
        kam.eyes = 'groot'; emote('!', 1.6); shout('Sinterklaas!', W / 2, 150, 2, '#e8463a');
        const tx = shoeX + side * 92;
        yield* tween(5, p => { S0.x = lerp(W / 2 + side * (W / 2 + 160), tx, ez(p)); S0.ph += st.dt * 7 * (1 - p * .7); });
        S0.ph = 0; yield* wait(.6);
        // the horse eats the carrot
        for (let k = 0; k < 4; k++) { yield* tween(.4, p => { S0.eat = p; }); carrot = Math.max(0, 1 - (k + 1) / 4); yield* tween(.4, p => { S0.eat = 1 - p; }); }
        kam.eyes = 'blij'; emote('hearts', 1.6);
        // and Sinterklaas drops a present in the shoe
        S0.wave = 1; gift = 1; yield* tween(.8, p => { giftY = 160 * (1 - ez(p)); }); emote('sparks', 1.4);
        const nuts = particles('front', { until: cur.t + 4, emit: (ps) => { if (rnd() < .4) ps.push(P({ x: S0.x + (rnd() - .5) * 60, y: FEET - 200, vx: (rnd() - .5) * 120, vy: -80, grav: 400, life: 1.2 })); },
          draw: (g, p) => { g.fillStyle = '#9a5a2a'; g.beginPath(); g.arc(p.x, Math.min(p.y, FEET + 4), 4, 0, 7); g.fill(); } });
        yield* wait(2); S0.wave = 0;
        // off he rides; Kamiel runs to his shoe
        yield* par((function* () { yield* tween(5, p => { S0.x = lerp(tx, W / 2 - side * (W / 2 + 200), ez(p)); S0.ph += st.dt * 8; }); S0.alpha = 0; })(),
          (function* () { yield* wait(1.5); yield* walkTo(shoeX - W / 2 - f * 50, 60); kam.face = f; kam.head = .2; yield* wait(.8); gift = 0; kam.head = 0; kam.eyes = 'groot'; emote('!', 1);
            particles('screen', { until: cur.t + .1, emit: (ps) => { for (let k = 0; k < 40; k++) ps.push(P({ x: shoeX, y: FEET - 30, vx: (rnd() - .5) * 400, vy: -200 - rnd() * 200, grav: 500, life: 1.6, c: k % 3 })); },
              draw: (g, p, tt) => { g.fillStyle = ['#e8463a', '#ffd23f', '#ffffff'][p.c]; g.globalAlpha = 1 - tt; g.fillRect(p.x, p.y, 5, 3); g.globalAlpha = 1; } });
            kam.eyes = 'blij'; emote('hearts', 2.5); yield* hop(30, .4); yield* hop(30, .4); })());
        stop(nuts); yield* tween(1, p => { shoe = 1 - p; }); yield* walkTo(0, 50); kam.eyes = '';
      } },
            begroeten: { can: () => !!greetFor && !greetFor.gone && !greetFor.busy && onScreen(greetFor), run: function* () { yield* greetRun(greetFor); } },
      // Heidi: the white lama. Lots of personality, mostly annoying: she won't cooperate and hates everything.
      lama: { run: function* () {
        const side = rnd() < .5 ? -1 : 1, H0 = { cx: W / 2 + side * (W / 2 + 130), s: .86, set: 'heidi', face: -side, eyes: 'vies' };
        const h = actor(H0);
        const near = () => kx() + side * 210;
        const huff = () => emote(pick(['angry', 'dots', 'angry']), 1.6, h);
        const smug = function* (sec) { h.lockPose = true; h.pose = 'tilt'; yield* wait(sec); h.lockPose = false; h.pose = 'stand'; };
        const leave = function* (slow) {
          h.eyes = 'vies'; h.face = side; yield* smug(1.2);
          yield* actorTo(h, W / 2 + side * (W / 2 + 150), slow ? 26 : 38);
        };
        const spit = function* () {
          h.face = kx() > h.cx ? 1 : -1; h.eyes = 'vies'; h.mouth = .4; yield* wait(.5); h.mouth = 1;
          const m0 = A.llamaPoint(h, 30, 380); let p = 0, hit = false;
          const f = fx('front', 0, (g) => {
            const t2 = kp(120, 300), x = lerp(m0.x, t2.x, p), y = lerp(m0.y, t2.y, p) - Math.sin(p * Math.PI) * 60;
            g.fillStyle = 'rgba(235,245,240,.92)';
            if (!hit) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillRect(x - 12 * h.face, y - 3, 10, 6); }
            else { const t3 = kp(120, 300); for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(t3.x + Math.cos(k * 1.7) * 18, t3.y + Math.sin(k * 2.3) * 14 + (cur.t % 4) * 2, 6 - k * .5, 0, 7); g.fill(); } }
          });
          yield* tween(.55, q => { p = q; }); h.mouth = 0; hit = true;
          kam.eyes = 'dicht'; kam.x += -h.face * 6; emote('sweat', 3); yield* shiver(.6, 4);
          return f;
        };
        const plan = (A.params && A.params.get('heidi')) || pick(['spuug', 'blokkeer', 'hoed', 'koppig', 'naapen', 'kont', 'trap', 'ballon', 'truck', 'duwen', 'verstop', 'graffiti', 'emmer', 'ballon', 'truck', 'duwen', 'verstop']);
        if (HEIDI2[plan]) { yield* HEIDI2[plan](h, side, { huff, smug, leave }); return; }
        kam.face = side;
        yield* actorTo(h, near(), 30);
        h.face = -side; emote('?', 2);
        if (plan === 'spuug') {
          yield* wait(2.5); h.eyes = 'rol'; h.eyeT = 0; yield* wait(3); huff(); yield* wait(1.5);
          const f = yield* spit(); yield* wait(1.5);
          h.eyes = 'blij'; yield* smug(3); h.eyes = 'vies'; yield* wait(1.2);
          kam.eyes = 'boos'; emote('angry', 2); yield* wait(2.2); stop(f);
          yield* leave(true); kam.eyes = ''; emote('dots', 2.5); yield* wait(2.5);
        } else if (plan === 'blokkeer') {   // she plants herself right in front of him, again and again
          h.layer = 'front';
          for (let k = 0; k < 4; k++) {
            const tx = kx() + (k % 2 ? -1 : 1) * 25;
            yield* actorTo(h, tx, 70); h.face = k % 2 ? 1 : -1; h.eyes = 'vies';
            yield* wait(1.4);
            const dx = (k % 2 ? 1 : -1) * 120; kam.eyes = 'boos';
            yield* walkTo(dx, 80); kam.face = dx > 0 ? -1 : 1; yield* wait(.6);
            if (k === 1) { h.eyes = 'rol'; h.eyeT = 0; yield* wait(2); }
          }
          huff(); yield* wait(1.2); h.layer = 'back';
          yield* leave(false); kam.eyes = ''; yield* walkTo(0, 60); emote('dots', 2); yield* wait(2);
        } else if (plan === 'hoed') {   // she takes his hat and walks off with it (he gets it back later)
          const O = KamielOutfits.OUTFITS, hat = A.outfit().find(id => (O.find(o => o.id === id) || {}).slot === 'hoofd');
          yield* actorTo(h, kx() + side * 110, 40); h.face = -side; yield* wait(1.2);
          if (hat) {
            kam.eyes = 'groot'; h.head = .15; yield* wait(.4); kam.outfit = A.outfit().filter(id => id !== hat); h.outfit = [hat]; h.head = 0; emote('sparks', 1, h);
            yield* wait(1); emote('!', 1.5); kam.eyes = 'triest'; h.eyes = 'blij'; yield* smug(2.5);
          } else {
            h.outfit = ['kroon']; emote('sparks', 1.2, h); h.eyes = 'blij'; yield* smug(2.5); kam.eyes = 'groot'; emote('?', 2);
          }
          h.eyes = 'vies';
          for (let k = 0; k < 2; k++) { yield* actorTo(h, kx() - side * 180, 45); h.lockPose = true; h.pose = 'tilt'; yield* wait(1); h.lockPose = false; yield* actorTo(h, kx() + side * 200, 45); }
          yield* leave(true); kam.eyes = ''; yield* wait(1.5);
        } else if (plan === 'koppig') {   // he asks her to move; she won't
          yield* actorTo(h, kx() + side * 140, 30); h.face = -side; yield* wait(1.5);
          kam.face = side; kam.head = .12; yield* walkTo(side * 55, 40); kam.face = side;
          for (let k = 0; k < 3; k++) {   // nudge, nudge, push
            const x0 = kam.x; yield* tween(.25, q => { kam.x = x0 + side * 14 * Math.sin(q * Math.PI); });
            h.sq = .96; yield* wait(.2); h.sq = 1; if (k === 1) { h.eyes = 'boos'; huff(); } yield* wait(.8);
          }
          h.sq = .82; h.eyes = 'dicht'; emote('dots', 4, h); kam.head = 0;   // she lies down. on purpose.
          yield* wait(3); kam.eyes = 'triest'; emote('sweat', 2);
          yield* walkTo(0, 45); kam.face = side; yield* wait(4);
          h.sq = 1; h.eyes = 'vies'; yield* wait(1.2);
          yield* leave(true); kam.eyes = ''; yield* wait(1.5);
        } else if (plan === 'naapen') {   // she mocks everything he does, badly
          yield* wait(1.5);
          yield* hop(55, .5); yield* wait(.5);
          h.sq = .9; yield* wait(.25); h.sq = 1; yield* tween(.7, q => { h.feet = FEET - Math.sin(q * Math.PI) * 18; }); h.feet = FEET;
          h.eyes = 'rol'; h.eyeT = 0; yield* wait(2.2); h.eyes = 'vies';
          kam.face = -side; yield* wait(1); h.face = side; yield* wait(1.2); kam.face = side; yield* wait(.5); h.face = -side;
          kam.eyes = 'blij'; emote('heart', 1.5); yield* wait(1.5); h.eyes = 'dicht'; emote('dots', 2, h); yield* wait(2); kam.eyes = 'triest';
          huff(); yield* leave(false); kam.eyes = ''; yield* wait(1.5);
        } else if (plan === 'kont') {   // turns her back on him, wiggles, and something smells
          yield* wait(1.5); h.face = side; h.eyes = 'vies'; yield* wait(1);
          yield* tween(1.2, q => { h.sx = 1 + Math.sin(q * 25) * .04; }); h.sx = 1;
          const b = A.llamaPoint(h, 770, 650);
          const gas = particles('front', { until: cur.t + 1.6, emit: (ps) => { if (rnd() < .5) ps.push(P({ x: b.x, y: b.y, vx: (rnd() - .5) * 40 - side * 30, vy: -10 - rnd() * 20, life: 4 })); },
            draw: (g, p, a) => { g.fillStyle = `rgba(140,200,60,${.35 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 8 + a * 34, 0, 7); g.fill(); } });
          yield* wait(1.5); kam.eyes = 'groot'; emote('!?', 2); kam.face = -side; yield* wait(2.5); kam.eyes = 'dicht'; emote('sweat', 3);
          yield* actorTo(h, W / 2 + side * (W / 2 + 150), 34); stop(gas); kam.face = side; kam.eyes = ''; yield* wait(2);
        } else {   // trap: she kicks something over (well, she tries)
          const gh = groundHits();
          if (gh.length) {
            const tgt = gh.sort((a2, b2) => Math.abs(a2.x - h.cx) - Math.abs(b2.x - h.cx))[0], tx = tgt.x + tgt.w / 2;
            yield* actorTo(h, tx + (h.cx > tx ? 1 : -1) * (tgt.w / 2 + 50), 40); h.face = h.cx > tx ? -1 : 1;
            h.eyes = 'boos'; let wob = 0;
            cur.itemOff = (it) => it === tgt.it ? { r: Math.sin(wob * 18) * .1 * Math.max(0, 1 - wob / 2) } : null;
            h.head = .18; yield* wait(.2); h.head = 0; yield* tween(2.2, () => { wob += st.dt; });
            cur.itemOff = null; h.face = kx() > h.cx ? 1 : -1; h.eyes = 'vies'; yield* smug(2);
          } else { h.eyes = 'rol'; h.eyeT = 0; yield* wait(3); }
          kam.eyes = 'groot'; emote('!?', 2); yield* wait(2); kam.eyes = '';
          yield* leave(false); yield* wait(1.5);
        }
      } },
      // the doorbell: a camera still appears in a frame next to Kamiel, and he goes to have a look
      deurbel: { run: function* () {
        kam.eyes = 'groot'; emote('!', 1.6);
        yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 45; }); kam.y = 0;
        yield* until(() => hitsOf(2, hh => hh.it.door).length > 0, 1.5);
        const hh = hitsOf(2, h2 => h2.it.door)[0], dogs = A.doorPets ? A.doorPets() : !!(hh && hh.it.doorPets);
        // with a camera still: walk up to its frame. Without: look at the edge of the screen, where the door would be
        const side = hh ? (hh.x + hh.w / 2 - W / 2 > kam.x ? 1 : -1) : sideOfRoom();
        const fx0 = hh ? hh.x + hh.w / 2 : W / 2 + side * (W / 2 + 40);
        if (hh) yield* walkTo(clamp(fx0 - W / 2 - side * (hh.w / 2 + 70), -W / 2 + 90, W / 2 - 90), 110, 10);
        else yield* walkTo(side * 140, 90);
        kam.face = side; kam.eyes = ''; kam.head = .1; emote('?', 2); yield* wait(2);
        yield* tween(2.2, p => { kam.head = .08 + Math.sin(p * 14) * .05; });
        kam.head = 0;
        if (dogs) {   // the dogs hear it too
          const a = pet('wifi', -side), b = pet('snoet', -side);
          const spot = (dx) => clamp(fx0 + side * dx, 60, W - 60);
          yield* par(
            (function* () { yield* petTo(a, spot(-60), PET.wifi.run * 1.4); for (let k = 0; k < 4; k++) { yield* petJump(a, 16, .28); emote('burst', .45, a); yield* wait(.25); } })(),
            (function* () { yield* wait(.5); yield* petTo(b, spot(-110), PET.snoet.run * 1.4); for (let k = 0; k < 5; k++) { yield* petJump(b, 12, .22); emote('burst', .4, b); yield* wait(.2); } })());
          kam.eyes = 'groot'; emote('sweat', 2.5); yield* wait(1.5);
          yield* par(petLeave(a, -side, PET.wifi.run * 1.6), (function* () { yield* wait(.3); yield* petLeave(b, -side, PET.snoet.run * 1.6); })());
        } else { emote('dots', 2.2); yield* wait(2.2); }
        kam.eyes = 'blij'; emote(rnd() < .5 ? 'heart' : '!', 1.6); yield* wait(1.8); kam.eyes = '';
        yield* walkTo(0, 70);
      } },
      /* ---------- living paintings (display.html: tableauAt) ----------
         The world stays (sky, panorama, horizon); the things on the grass in view step aside; props are drawn here in pixels,
         or an uploaded element takes their place (Studio: "Deel van een levend schilderij", A.pieceImg(id)). Everyone stays in
         the painting all day, with little things happening; when the day is over the painting ends. */
      schilderij: { max: 1e9, run: function* () {
        const T = A.tableau && A.tableau(); if (!T) return;
        cur.itemOff = () => ({ y: 6000 });   // no ordinary elements: all eyes on the painting (sky, panorama and hills stay)
        A.log && A.log('event', 'Levend schilderij: ' + T.name + '.');
        yield* (TAB[T.id] || TAB.kerststal)(T.id);
      } },
      // someone rings: the doorbell camera stands big on the right (display.html, drawBelScreen); Kamiel goes to the left to watch
      belkijk: { max: 1900, run: function* () {
        const B = A.bel ? A.bel() : { on: false, mid: 200 };
        const spot = () => (A.bel ? A.bel().mid : B.mid) - W / 2;
        kam.eyes = 'groot'; emote('!', 1.4);
        yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 40; }); kam.y = 0;
        yield* walkTo(spot(), 170, 13); kam.face = 1; kam.eyes = ''; kam.head = .06;
        const dogs = A.doorPets ? A.doorPets() : false;
        let a = null, b = null;
        if (dogs) {   // the dogs hear it too: they come and bark at the screen
          a = pet('wifi', -1); b = pet('snoet', -1);
          const bark = function* (p, n, h) { for (let k = 0; k < n; k++) { yield* petJump(p, h, .26); emote('burst', .45, p); yield* wait(.22); } };
          yield* par(
            (function* () { yield* petTo(a, W / 2 + spot() + 70, PET.wifi.run * 1.6); a.face = 1; yield* bark(a, 4, 14); hold(a, 'sit'); })(),
            (function* () { yield* wait(.4); yield* petTo(b, W / 2 + spot() - 60, PET.snoet.run * 1.6); b.face = 1; yield* bark(b, 5, 11); hold(b, 'sit'); })());
        }
        // watching, now and then a little something, until the screen goes away
        let n = 0;
        while (A.bel && A.bel().on) {
          yield* wait(.5); n++;
          if (n % 7 === 0) { const r0 = rnd();
            if (r0 < .3) { kam.head = .14; emote('?', 1.6); yield* wait(1.6); kam.head = .06; }
            else if (r0 < .5) { yield* tween(1.5, p => { kam.head = .06 + Math.sin(p * 12) * .05; }); kam.head = .06; }
            else if (r0 < .65) { kam.eyes = 'groot'; yield* wait(1.2); kam.eyes = ''; }
            else if (r0 < .8 && a) { hold(a, null); yield* petJump(a, 10, .26); emote('burst', .45, a); hold(a, 'sit'); }
            else emote('dots', 1.6);
          }
        }
        kam.head = 0;
        if (a) { hold(a, null); hold(b, null); yield* par(petLeave(a, -1, PET.wifi.run), (function* () { yield* wait(.3); yield* petLeave(b, -1, PET.snoet.run); })()); }
        yield* walkTo(0, 90);
      } },
      // the front door opened while nobody was home: Wifi and Snoet race to the left (the door) and bark, then wait there
      deurblaf: { run: function* () {
        const side = -1, asleep = A.bed && (A.bed.mode === 'slaapt' || A.bed.mode === 'slaapwandel');
        if (!asleep) { kam.eyes = 'groot'; emote('!', 1.4); kam.face = side; }
        const a = pet('wifi', -side), b = pet('snoet', -side);
        const bark = function* (p, n, h) { for (let k = 0; k < n; k++) { yield* petJump(p, h, .26); emote('burst', .45, p); yield* wait(.22); } };
        yield* par(
          (function* () { yield* petTo(a, 80, PET.wifi.run * 1.6); a.face = side; yield* bark(a, 5, 16); })(),
          (function* () { yield* wait(.4); yield* petTo(b, 150, PET.snoet.run * 1.6); b.face = side; yield* bark(b, 6, 12); })(),
          (function* () { if (asleep) return; yield* walkTo(-120, 80); kam.face = side; kam.head = .08; emote('?', 2); })());
        // then they sit by the door, ears up, now and then another bark
        hold(a, 'sit'); hold(b, 'sit');
        for (let k = 0; k < 6; k++) { yield* wait(1.6 + rnd() * 1.4); const p = rnd() < .5 ? a : b; hold(p, null); yield* bark(p, 2, 10); hold(p, 'sit'); }
        if (!asleep) { kam.head = 0; kam.eyes = ''; emote('dots', 1.6); yield* wait(1.6); }
        hold(a, null); hold(b, null);
        yield* par(petLeave(a, 1, PET.wifi.run), (function* () { yield* wait(.4); yield* petLeave(b, 1, PET.snoet.run); })(), asleep ? wait(0) : walkTo(0, 60));
      } },
      // the front door opened in the night: Kamiel wakes up (slaapmuts, pyjama), yawns, and sleepwalks like a zombie;
      // after a while (Studio, standard 20 min) he goes back to bed
      slaapwandel: { max: 3700, run: function* () {
        const B = A.bed, total = Math.max(60, (A.sleepwalkMin ? A.sleepwalkMin() : 20) * 60), t0 = cur.t;
        const inHouse = !!(B && B.mode === 'slaapt' && B.house !== null);
        const G = B && B.geom ? B.geom() : { HX: 330, DOOR: 266, SPOT: 95 };
        const HX = inHouse ? B.house - A.cam() : 0, DOOR = HX - (G.HX - G.DOOR);
        A.log && A.log('event', "De voordeur ging 's nachts open: Kamiel slaapwandelt.");
        withOutfit(['slaapmuts', 'pyjama']);
        if (inHouse) {
          B.mode = 'slaapwandel'; B.zzz = 0; kam.hide = true;
          yield* tween(1.2, p => { B.light = p; }); yield* wait(1.5);
          yield* tween(1, p => { B.door = ez(p); });
          kam.hide = false; kam.eyes = 'dicht'; kam.x = DOOR + 18; kam.face = -1;
          yield* tween(1.8, p => { kam.alpha = p; kam.s = .85 + .15 * p; kam.x = DOOR + 18 - 30 * p; });
          yield* tween(1, p => { B.door = 1 - ez(p); B.light = 1 - p * .6; });
        } else { kam.eyes = 'dicht'; emote('!', 1); yield* wait(1); }
        // still half asleep: a big yawn
        kam.eyes = 'dicht'; kam.head = -.16; kam.mouth = .85; yield* wait(1.8); kam.mouth = 0; kam.head = 0; emote('zzz', 3); yield* wait(2);
        // like a zombie: eyes shut, head forward and down, stiff and slow, swaying
        const zombieTo = function* (tx) {
          const dur = Math.max(.5, Math.abs(tx - kam.x) / 20), ph = rnd() * 6;
          yield* par(walkTo(tx, 20, 3), tween(dur, p => { const q = p * dur; kam.head = .24 + Math.sin(q * 2.1 + ph) * .05; kam.r = Math.sin(q * 1.3 + ph) * .045; }));
          kam.r = 0;
        };
        let d = rnd() < .5 ? -1 : 1;
        while (cur.t - t0 < total - 45) {
          const tx = clamp(kam.x + d * (110 + rnd() * 220), -W / 2 + 110, W / 2 - 110);
          if (Math.abs(tx - kam.x) < 40) { d = -d; continue; }
          yield* zombieTo(tx);
          const r0 = rnd();
          if (r0 < .3) { emote('zzz', 3); yield* tween(3, p => { kam.head = .26 + Math.sin(p * 9) * .07; }); }
          else if (r0 < .45) { yield* shiver(.3, 3); emote('?', 1.4); yield* wait(1); }   // bumps into something
          else if (r0 < .6) { kam.head = -.12; kam.mouth = .8; yield* wait(1.5); kam.mouth = 0; }   // yawns
          else if (r0 < .7) { yield* tween(4, p => { kam.r = Math.sin(p * 5) * .07; kam.head = .3; }); kam.r = 0; }   // stands swaying
          yield* wait(1 + rnd() * 4);
          if (rnd() < .7) d = -d;
        }
        // back to bed, still asleep
        if (inHouse) {
          yield* zombieTo(DOOR); kam.face = 1;
          yield* tween(1, p => { B.light = .4 + .6 * p; B.door = ez(p); });
          yield* tween(2, p => { kam.s = 1 - .15 * p; kam.alpha = 1 - p; kam.x = DOOR + 18 * p; });
          kam.hide = true;
          yield* tween(1.2, p => { B.door = 1 - ez(p); });
          yield* wait(2); yield* tween(2, p => { B.light = 1 - p; });
          B.zzz = 1; B.mode = 'slaapt'; B.save();
        } else { yield* zombieTo(0); kam.head = .2; emote('zzz', 4); yield* wait(4); }
        A.log && A.log('event', 'Kamiel ligt terug in bed.');
      } },
      // someone stands in front of the tablet: Kamiel comes closer to have a look, then goes back
      kijken: { run: function* () {
        kam.eyes = 'groot'; emote('!', 1.2); yield* wait(1.1); kam.eyes = '';
        yield* approach(1.6, 390, 1370, FEET + 75, 2.6);
        kam.head = .06; yield* wait(.6); kam.eyes = 'dicht'; yield* wait(.2); kam.eyes = ''; yield* wait(.8);
        emote(pick(['heart', '?', 'hearts']), 2); kam.eyes = 'blij'; yield* wait(2.2);
        kam.eyes = ''; kam.head = 0; yield* wait(.5);
        yield* backOff(2.4);
      } },
      wifi: { run: function* () { yield* petVisit('wifi'); } },
      snoet: { run: function* () { yield* petVisit('snoet'); } },
      pippa: { run: function* () { yield* petVisit('pippa'); } },
      pebbels: { run: function* () { yield* petVisit('pebbels'); } },
      dobby: { run: function* () { yield* petVisit('dobby'); } },
      omdraaien: { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        yield* walkTo(d * 150, 70); yield* wait(.8); emote('?', 1.8); yield* wait(1.6);
        kam.face = -d; kam.eyes = 'groot'; emote('!', 1.2); yield* wait(1.1); kam.eyes = '';
        yield* walkTo(0, 85); yield* travel(-d, 70);
      } },
      camera: { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        yield* walkTo(d * (W / 2 + 90), 70); yield* wait(2.5);
        yield* walkTo(d * (W / 2 - 120), 55); kam.face = -d;
        yield* wait(.5); emote('dots', 3.5); yield* wait(3.5); emote('!?', 1.6); yield* wait(1.6);
        // now the camera does follow
        const target = A.center(d); let kw = A.cam() + kam.x;
        kam.face = d; kam.pose = 'walk'; kam.rate = 6;
        while (Math.abs(A.cam() - target) > .5 || Math.abs(kw - target) > .5) {
          const c = A.cam(); A.setCam(Math.abs(target - c) < 120 * st.dt ? target : c + d * 120 * st.dt);
          kw = Math.abs(target - kw) < 70 * st.dt ? target : kw + d * 70 * st.dt;
          kam.x = kw - A.cam(); if (Math.abs(kw - target) < .5) kam.pose = '';
          yield;
        }
        kam.x = 0; kam.pose = ''; A.arrive();
      } },
      inspecteren: { can: () => groundHits().length > 0, run: function* () {
        const hh = pick(groundHits()), tx = hh.x + hh.w / 2 - W / 2, side = tx > kam.x ? 1 : -1;
        yield* walkTo(clamp(tx - side * (hh.w / 2 + 60), -W / 2 + 80, W / 2 - 80), 60);
        kam.face = side; kam.head = .12; emote('?', 2.4); yield* wait(2.4);
        yield* tween(3, p => { kam.head = .1 + Math.sin(p * 22) * .05; });
        kam.head = -.05; yield* wait(.8); kam.head = .15; yield* wait(1.2); kam.head = 0;
        emote(rnd() < .5 ? '!' : 'dots', 1.8); yield* wait(1.8);
        yield* walkTo(0, 60);
      } },
      schrikken: { run: function* () {
        kam.eyes = 'groot'; emote('!', 2.6);
        yield* tween(.35, p => { kam.y = Math.sin(p * Math.PI) * 70; kam.sq = 1 + .1 * Math.sin(p * Math.PI); }); kam.y = 0; kam.sq = 1;
        yield* shiver(1.6, 7); emote('sweat', 3); yield* shiver(2, 2.5);
        kam.eyes = ''; yield* wait(1);
      } },
      rondje: { run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        yield* walkTo(d * (W / 2 + 90), 75); yield* wait(1.5);
        kam.x = -d * (W / 2 + 90); yield* walkTo(0, 75);
        emote('dots', 2); yield* wait(2);
      } },
      springen: { run: function* () {
        for (let k = 0; k < 3; k++) { yield* hop(70 + k * 25, .55 + k * .08); yield* wait(.25); }
        emote('sparks', 2); yield* wait(1.5);
      } },
      vergeten: { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        yield* wait(5); emote('dots', 3); yield* wait(3.5);
        kam.eyes = 'groot'; emote('!', 1.4); yield* wait(1); kam.face = d; yield* wait(.4); kam.eyes = '';
        yield* travel(d, 280, { rate: 16 });
        kam.mouth = .5; emote('sweat', 3); yield* tween(3, p => { kam.sq = 1 + Math.sin(p * 30) * .02; kam.mouth = .3 + .3 * Math.abs(Math.sin(p * 15)); });
        kam.mouth = 0; kam.sq = 1;
      } },
      rondkijken: { run: function* () {
        for (let k = 0; k < 6; k++) {
          kam.face = -kface(); kam.head = pick([0, -.12, .06]);
          if (k % 2) emote(k === 5 ? '!?' : '?', 1); yield* wait(.6 + rnd() * .9);
        }
        kam.head = 0; yield* wait(1);
      } },
      lucht: { can: () => skyThings().length > 0, run: function* () {
        const t = pick(skyThings()); kam.face = t.x > kx() ? 1 : -1;
        yield* tween(1, p => { kam.head = -.24 * ez(p); });
        emote('sparks', 5); yield* wait(5.5);
        kam.eyes = 'blij'; yield* wait(1.5); kam.eyes = '';
        yield* tween(1, p => { kam.head = -.24 * (1 - ez(p)); });
      } },
      slapen: { run: function* () {
        kam.eyes = 'dicht'; yield* tween(2, p => { kam.head = .18 * ez(p); });
        emote('zzz', 13); yield* tween(13, p => { kam.sq = 1 + Math.sin(p * 18) * .015; });
        kam.eyes = 'groot'; kam.head = -.05; emote('!', 1.8);
        yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 50; }); kam.y = 0;
        yield* shiver(1.2, 4); kam.head = 0; yield* wait(1.2); kam.eyes = '';
      } },
      yoga: { run: function* () {
        kam.eyes = 'dicht'; emote('sparks', 3.5); yield* wait(3);
        yield* tween(2, p => { kam.r = -.28 * ez(p); }); yield* wait(3);
        yield* tween(2, p => { kam.r = -.28 + .56 * ez(p); }); yield* wait(3);
        yield* tween(1.5, p => { kam.r = .28 * (1 - ez(p)); kam.sq = 1 - .18 * ez(p); kam.head = .2 * ez(p); }); yield* wait(3);
        yield* tween(1.5, p => { kam.sq = .82 + .18 * ez(p); kam.head = .2 - .4 * ez(p); kam.y = 14 * ez(p); }); yield* wait(2.5);
        yield* tween(1, p => { kam.head = -.2 * (1 - p); kam.y = 14 * (1 - p); });
        kam.eyes = 'blij'; emote('sparks', 2); yield* wait(2); kam.eyes = '';
      } },
      strekken: { run: function* () {
        yield* tween(1.8, p => { const e = ez(p); kam.sq = 1 + .18 * e; kam.sx = 1 - .08 * e; kam.head = -.18 * e; }); kam.eyes = 'dicht'; kam.mouth = .7;
        yield* wait(1.4); kam.mouth = 0;
        yield* tween(1, p => { const e = ez(p); kam.sq = 1.18 - .28 * e; kam.sx = .92 + .28 * e; kam.head = -.18 + .3 * e; });
        yield* wait(1.4);
        yield* tween(1, p => { const e = ez(p); kam.sq = .9 + .1 * e; kam.sx = 1.2 - .2 * e; kam.head = .12 * (1 - e); });
        kam.eyes = 'blij'; yield* wait(1.5); kam.eyes = '';
      } },
      passen: { run: function* () {
        const O = KamielOutfits.OUTFITS, hats = O.filter(o => o.slot === 'hoofd').map(o => o.id), eyes = O.filter(o => o.slot === 'ogen').map(o => o.id);
        for (let k = 0; k < 14; k++) {
          const pickd = [pick(hats)]; if (rnd() < .6) pickd.push(pick(eyes));
          withOutfit(pickd); emote('sparks', .5); kam.face = k % 3 ? kam.face : -kface();
          yield* wait(.65);
        }
        emote(pick(['heart', '!', 'dots']), 2); yield* wait(2.5);
        kam.outfit = null; yield* wait(.8);
      } },
      verstoppen: { can: () => hitsOf(1).length > 0, run: function* () {
        const hh = pick(hitsOf(1)), tx = hh.x + hh.w / 2 - W / 2, sTo = clamp(hh.h * .7 / 225, .2, .7), fTo = hh.foot - 3;
        kam.face = tx > kam.x ? 1 : -1; kam.pose = 'walk'; kam.rate = 5;
        yield* tween(5, p => { const e = ez(p); kam.x = lerp(0, tx, e); kam.s = lerp(1, sTo, e); kam.feet = lerp(FEET, fTo, e); if (p > .55) kam.layer = 'far'; else if (p > .2) kam.layer = 'mid'; });
        kam.pose = ''; yield* wait(4);
        // peeks out, twice
        for (let k = 0; k < 2; k++) {
          const dx = (k ? -1 : 1) * hh.w * .45; kam.face = dx > 0 ? 1 : -1; const x0 = kam.x;
          yield* tween(.8, p => { kam.x = x0 + dx * ez(p); }); kam.layer = 'mid'; emote('?', 1.4, null); yield* wait(1.4);
          kam.layer = 'far'; yield* tween(.6, p => { kam.x = x0 + dx * (1 - ez(p)); }); yield* wait(2.5);
        }
        kam.face = tx > 0 ? -1 : 1; kam.pose = 'walk'; const x1 = kam.x;
        yield* tween(5, p => { const e = ez(p); kam.x = lerp(x1, 0, e); kam.s = lerp(sTo, 1, e); kam.feet = lerp(fTo, FEET, e); kam.layer = p > .8 ? 'front' : p > .45 ? 'mid' : 'far'; });
        kam.feet = null; kam.pose = ''; kam.layer = 'front';
      } },
      omduwen: { can: () => hitsOf(1).length > 0, run: function* () {
        const hh = pick(hitsOf(1)), tx = hh.x + hh.w / 2 - W / 2, side = tx > 0 ? 1 : -1, sTo = clamp(hh.h * .45 / 225, .18, .6), fTo = hh.foot + 2;
        const goalX = tx - side * (hh.w / 2 + 128 * sTo * .35);
        kam.face = side; kam.eyes = 'boos'; emote('angry', 1.5); yield* wait(1.2);
        kam.pose = 'walk'; kam.rate = 14; kam.layer = 'mid';
        yield* tween(2.4, p => { kam.x = lerp(0, goalX, p); kam.s = lerp(1, sTo, p); kam.feet = lerp(FEET, fTo, p); });
        let wob = 0;
        cur.itemOff = (it) => it === hh.it ? { r: Math.sin(wob * 20) * .06 * Math.max(0, 1 - wob / 2.5) } : null;
        kam.pose = ''; kam.eyes = 'x';
        const x0 = kam.x;
        yield* tween(.6, p => { wob += st.dt; kam.x = x0 - side * 40 * sTo * Math.sin(p * Math.PI / 2); kam.r = -side * .3 * (1 - p); });
        emote('stars', 3.5);
        yield* tween(3, () => { wob += st.dt; }); kam.r = 0; kam.eyes = '';
        kam.face = -side; kam.pose = 'walk'; kam.rate = 5; const x1 = kam.x;
        yield* tween(4.5, p => { const e = ez(p); kam.x = lerp(x1, 0, e); kam.s = lerp(sTo, 1, e); kam.feet = lerp(fTo, FEET, e); });
        kam.feet = null; kam.pose = ''; kam.layer = 'front';
      } },
      duizelig: { run: function* () {
        kam.eyes = 'spiraal'; emote('stars', 9);
        yield* tween(9, p => { const a = p * 9 * 2.2; kam.r = Math.sin(a) * .12; kam.x = Math.sin(a * .5) * 14; });
        kam.r = 0; kam.x = 0; kam.eyes = ''; yield* wait(1);
      } },
      triest: { run: function* () {
        kam.eyes = 'triest'; yield* tween(1.5, p => { kam.head = .15 * ez(p); });
        const drops = particles('front', { until: 10.5, emit: (ps) => { if (rnd() < .5) { const h = kp(200, -150); ps.push(P({ x: h.x - 40 + rnd() * 80, y: h.y + 10, vy: 260, life: .5 })); } },
          draw: (g, p) => { g.fillStyle = 'rgba(126,200,255,.9)'; g.fillRect(p.x, p.y, 2, 9); } });
        const cl = fx('front', 0, (g) => { const h = kp(200, -150); sprC(g, SP.raincloud, h.x, h.y, 7); });
        emote('tears', 11); yield* wait(11); stop(cl); stop(drops);
        yield* tween(1.2, p => { kam.head = .15 * (1 - ez(p)); }); kam.eyes = '';
      } },
      blij: { run: function* () {
        kam.eyes = 'blij'; emote('hearts', 8);
        for (let k = 0; k < 4; k++) { yield* hop(30, .4); kam.face = -kface(); yield* wait(.5); }
        emote('sparks', 3); yield* wait(3); kam.eyes = '';
      } },
      zweten: { run: function* () {
        emote('sweat', 10); kam.eyes = 'triest';
        yield* tween(10, p => { kam.mouth = .3 + .35 * Math.abs(Math.sin(p * 40)); kam.sq = 1 + Math.sin(p * 40) * .012; kam.head = .06; });
        kam.mouth = 0; kam.eyes = ''; kam.head = 0; kam.sq = 1;
      } },
      koud: { run: function* () {
        emote('snow', 12);
        yield* tween(1.5, p => { kam.cold = p; });
        const breath = particles('front', { until: 11, emit: (ps) => { if (rnd() < .06) { const m = kp(20, 390); ps.push(P({ x: m.x, y: m.y, vx: kface() * 30, vy: -14, life: 1.6 })); } },
          draw: (g, p, a) => { g.fillStyle = `rgba(240,248,255,${.6 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 4 + a * 14, 0, 7); g.fill(); } });
        yield* shiver(4, 3);
        withOutfit(['muts', 'sjaal']); emote('sparks', .6);
        yield* shiver(6, 2.4);
        stop(breath);
        yield* tween(1.5, p => { kam.cold = 1 - p; });
        yield* wait(1); kam.outfit = null;
      } },
      grondje: { can: () => groundHits().length > 0, run: function* () {
        const hh = groundHits().sort((a, b) => a.h - b.h)[0], tx = hh.x + hh.w / 2 - W / 2, side = tx > kam.x ? 1 : -1;
        kam.head = .2;
        yield* walkTo(clamp(tx - side * (hh.w / 2 + 50), -W / 2 + 80, W / 2 - 80), 40);
        kam.face = side; emote('?', 2); yield* wait(2.5);
        yield* tween(2, p => { kam.head = .2 + Math.sin(p * 12) * .04; });
        emote(rnd() < .5 ? 'heart' : 'dots', 2); yield* wait(2);
        kam.head = 0; yield* walkTo(0, 55);
      } },
      zweven: { run: function* () {
        emote('sparks', 9); kam.eyes = 'groot';
        yield* tween(3, p => { kam.y = 130 * ez(p); kam.r = .08 * Math.sin(p * 4); }); kam.eyes = 'blij';
        yield* tween(4, p => { kam.y = 130 + Math.sin(p * 9) * 10; kam.r = .1 * Math.sin(p * 6); });
        yield* tween(2.5, p => { kam.y = 130 * (1 - ez(p)); kam.r = .08 * (1 - p) * Math.sin(p * 5); });
        kam.y = 0; kam.r = 0; kam.sq = .9; yield* wait(.15); kam.sq = 1; kam.eyes = ''; yield* wait(1);
      } },
      reus: { run: function* () {
        const v = view({});
        yield* tween(3, p => { kam.s = 1 + 1.3 * ez(p); });
        emote('!', 1.5); yield* tween(2.5, () => shake(v, 4)); v.dx = v.dy = 0;
        yield* wait(1.5);
        yield* tween(2.5, p => { kam.s = 2.3 - 1.3 * ez(p); }); kam.s = 1; cur.post = null;
        emote('dots', 2); yield* wait(2);
      } },
      oordeel: { can: () => photoHits().length > 0, run: function* () {
        const hh = pick(photoHits()), tx = hh.x + hh.w / 2 - W / 2, side = tx > kam.x ? 1 : -1;
        yield* walkTo(clamp(tx - side * (hh.w / 2 + 70), -W / 2 + 80, W / 2 - 80), 55);
        kam.face = side; kam.eyes = 'vies'; kam.head = -.06; emote('dots', 4); yield* wait(4.5);
        kam.face = -side; yield* wait(1.2); kam.face = side; yield* wait(1.5);   // looks at the camera: "really?"
        emote('angry', 1.6); yield* wait(2); kam.head = 0; kam.eyes = '';
        yield* walkTo(0, 55);
      } },
      verliefd: { can: () => photoHits().length > 0, run: function* () {
        const hh = pick(photoHits()), tx = hh.x + hh.w / 2 - W / 2, side = tx > kam.x ? 1 : -1;
        yield* walkTo(clamp(tx - side * (hh.w / 2 + 70), -W / 2 + 80, W / 2 - 80), 55);
        kam.face = side; kam.eyes = 'hart'; kam.blush = true; emote('hearts', 8);
        yield* tween(8, p => { kam.head = .05 + Math.sin(p * 10) * .04; kam.sq = 1 + Math.sin(p * 20) * .01; });
        kam.head = 0; kam.eyes = ''; kam.blush = false; yield* walkTo(0, 55);
      } },
      dansen: { run: function* () {
        withOutfit([]); emote('notes', 14);
        const lights = fx('front', 0, (g) => { g.save(); g.globalCompositeOperation = 'lighter';
          ['rgba(255,60,160,.18)', 'rgba(60,200,255,.18)', 'rgba(255,230,60,.15)'].forEach((c, k) => { const x = W / 2 + Math.sin(cur.t * 2 + k * 2) * 260;
            g.fillStyle = c; g.beginPath(); g.ellipse(x, FEET - 6, 90, 18, 0, 0, 7); g.fill(); }); g.restore(); });
        yield* tween(14, p => { const b = p * 14 / .45, ph = b % 1; kam.y = Math.abs(Math.sin(ph * Math.PI)) * 18; kam.face = Math.floor(b / 2) % 2 ? 1 : -1;
          kam.r = Math.sin(p * 14 * 7) * .08; kam.head = Math.sin(ph * Math.PI * 2) * .1; kam.eyes = Math.floor(b / 8) % 2 ? 'blij' : ''; });
        stop(lights); kam.y = 0; kam.r = 0; kam.head = 0; kam.eyes = ''; kam.outfit = null; yield* wait(.8);
      } },
      ijsberen: { run: function* () {
        emote('dots', 3);
        for (let k = 0; k < 4; k++) { yield* walkTo(k % 2 ? -120 : 120, 60); yield* wait(.4); }
        yield* walkTo(0, 60); emote('?', 1.5); yield* wait(1.5);
      } },
      wegrennen: { run: function* () {
        const d = sideOfRoom();
        kam.eyes = 'groot'; emote('!', 1.5); yield* tween(.3, p => { kam.y = Math.sin(p * Math.PI) * 50; }); kam.y = 0;
        yield* walkTo(d * (W / 2 + 100), 300, 18); kam.eyes = '';
        yield* wait(4);
        kam.eyes = 'groot'; emote('sweat', 9);
        const x0 = kam.x; kam.face = -d; kam.pose = 'walk'; kam.rate = 3;
        yield* tween(8, p => { kam.x = lerp(x0, 0, p) + (rnd() - .5) * 3; if ((p * 8) % 2 > 1.7) kam.face = d; else kam.face = -d; });
        kam.pose = ''; kam.face = -d; yield* shiver(1.5, 2); kam.eyes = '';
      } },
      wolk: { run: function* () {
        const d = 1;   // the clouds drift with the wind, to the right
        kam.face = d; kam.head = -.22; emote('sparks', 2);
        yield* walkTo(W / 2 - 72, 40);
        // bonk: the edge of the scene
        const v = view({}); kam.eyes = 'x'; emote('stars', 3.5); emote('burst', .9);
        yield* tween(.4, p => { kam.x = W / 2 - 72 - 30 * Math.sin(p * Math.PI / 2); kam.r = -.25 * (1 - p); shake(v, 6 * (1 - p)); });
        cur.post = null; kam.r = 0; kam.head = 0; yield* wait(3); kam.eyes = '';
        yield* walkTo(0, 60);
      } },
      'moonwalk-weg': { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1;
        withOutfit(['zonnebril', 'hoed']); emote('sparks', 1); yield* wait(1.2);
        emote('notes', 16);
        yield* travel(d, 55, { face: -d, rate: -5, each: () => { kam.head = Math.sin(cur.t * 8) * .05; } });
        kam.head = 0; kam.face = -d; yield* wait(1.5); emote('sparks', 1); yield* wait(.4); kam.outfit = null;
      } },
      moonwalk: { run: function* () {
        withOutfit(['zonnebril', 'hoed']); emote('sparks', 1); yield* wait(1.2); emote('notes', 11);
        for (let k = 0; k < 4; k++) {
          const d = k % 2 ? 1 : -1, x0 = kam.x, x1 = d * 90; kam.face = -d; kam.pose = 'walk'; kam.rate = -5;
          yield* tween(Math.abs(x1 - x0) / 55, p => { kam.x = lerp(x0, x1, p); });
        }
        const x0 = kam.x; kam.face = x0 > 0 ? -1 : 1;
        yield* tween(Math.abs(x0) / 55, p => { kam.x = lerp(x0, 0, p); });
        kam.pose = ''; yield* hop(25, .35); kam.head = -.15; yield* wait(1.2); kam.head = 0; kam.outfit = null;
      } },
      zoom: { run: function* () {
        const v = view({ z: 1 });
        const at = (p) => { const h = kp(190, 250); v.z = lerp(1, 3.6, p); v.cx = lerp(W / 2, h.x, p); v.cy = lerp(H / 2, h.y, p); };
        yield* tween(7, p => at(ez(p)));
        yield* wait(1.5); kam.pose = 'blink'; yield* wait(.18); kam.pose = ''; yield* wait(.9); kam.pose = 'blink'; yield* wait(.15); kam.pose = '';
        yield* wait(1.5);
        yield* tween(4.5, p => at(1 - ez(p))); cur.post = null;
      } },
      sniper: { run: function* () {
        const from = rnd() < .5 ? { x: -30, y: 60 + rnd() * 120 } : { x: W + 30, y: 60 + rnd() * 120 };
        let on = 0, dot = { x: 0, y: 0 };
        fx('front', 0, (g) => {
          if (on <= 0) return;
          const b = kp(470, 800); dot.x = b.x + Math.sin(cur.t * 2.3) * 22 + Math.sin(cur.t * 7.1) * 5; dot.y = b.y + Math.cos(cur.t * 1.7) * 26;
          g.save(); g.globalAlpha = on; g.strokeStyle = 'rgba(255,30,40,.55)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(dot.x, dot.y); g.stroke();
          g.fillStyle = 'rgba(255,40,40,.35)'; g.beginPath(); g.arc(dot.x, dot.y, 9, 0, 7); g.fill(); g.fillStyle = '#ff2020'; g.beginPath(); g.arc(dot.x, dot.y, 3.5, 0, 7); g.fill(); g.restore();
        });
        yield* tween(1.5, p => { on = p; });
        yield* wait(1.5); kam.eyes = 'groot'; kam.face = from.x < W / 2 ? -1 : 1; emote('!', 1.8); yield* wait(1.4);
        emote('sweat', 6); yield* shiver(6, 3);
        yield* tween(.5, p => { on = 1 - p; }); on = 0;
        yield* wait(1); kam.eyes = ''; emote('dots', 2); yield* wait(2);
      } },
      laser: { run: function* () {
        const dot = { x: kx() + 200, y: FEET - 8, on: 0 };
        fx('front', 0, (g) => { if (!dot.on) return; g.save(); g.globalAlpha = dot.on; g.fillStyle = 'rgba(255,40,40,.35)'; g.beginPath(); g.ellipse(dot.x, dot.y, 12, 5, 0, 0, 7); g.fill();
          g.fillStyle = '#ff2020'; g.beginPath(); g.ellipse(dot.x, dot.y, 4, 2.4, 0, 0, 7); g.fill(); g.restore(); });
        yield* tween(.6, p => { dot.on = p; });
        kam.eyes = 'groot'; kam.face = dot.x > kx() ? 1 : -1; kam.head = .12; emote('!', 1.2); yield* wait(1.5);
        for (let k = 0; k < 5; k++) {
          const tx = dot.x - W / 2 - (dot.x > kx() ? 1 : -1) * 60;
          kam.face = dot.x > kx() ? 1 : -1;
          yield* tween(.4, p => { kam.sq = 1 - .12 * p; });
          const x0 = kam.x; kam.sq = 1;
          yield* tween(.5, p => { kam.x = lerp(x0, tx, p); kam.y = Math.sin(p * Math.PI) * 45; }); kam.y = 0;
          // the dot zips away just before he lands on it
          const nx = clamp(W / 2 + (rnd() - .5) * 600, 100, W - 100), ox = dot.x;
          yield* tween(.25, p => { dot.x = lerp(ox, nx, p); });
          yield* wait(.5 + rnd() * .8);
        }
        yield* tween(.4, p => { dot.on = 1 - p; }); dot.on = 0;
        kam.head = 0; kam.eyes = ''; emote('?', 2); yield* wait(1); kam.face = -kface(); yield* wait(1.2);
        yield* walkTo(0, 60);
      } },
      verveeld: { run: function* () {
        const d = rnd() < .5 ? -1 : 1, t0 = cur.t;
        emote('dots', 2.5); yield* tween(1.5, p => { kam.sq = 1 - .05 * Math.sin(p * Math.PI); }); yield* wait(.8);
        yield* walkTo(d * (W / 2 + 100), 60);
        yield* until(() => cur.t - t0 > 47, 50);
        kam.eyes = 'groot'; kam.mouth = .6;
        yield* walkTo(0, 280, 18);
        kam.face = d; emote('sweat', 5);
        yield* tween(4, p => { kam.mouth = .3 + .4 * Math.abs(Math.sin(p * 30)); kam.sq = 1 + Math.sin(p * 30) * .02; if (p > .5) kam.face = -d; });
        kam.mouth = 0; kam.sq = 1; kam.eyes = '';
      } },
      'lens-staren': { run: function* () {
        yield* approach(3.2, 190, 250, H * .45, 4);
        yield* tween(2, p => { kam.blur = 3 * p; });
        yield* wait(2); kam.pose = 'blink'; yield* wait(.2); kam.pose = ''; yield* wait(3);
        yield* backOff(4);
      } },
      'lens-ruiken': { run: function* () {
        yield* approach(4.3, 40, 330, H * .5, 4);
        kam.blur = 1.2;
        const fog = fx('screen', 0, (g) => { const n = kp(10, 340), a = Math.min(.4, (cur.t - fogT) * .05);
          const gr = g.createRadialGradient(n.x, n.y, 10, n.x, n.y, 260); gr.addColorStop(0, `rgba(235,240,245,${a})`); gr.addColorStop(1, 'rgba(235,240,245,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
        const fogT = cur.t;
        for (let k = 0; k < 6; k++) { emote('sniff', .5); yield* tween(.35, p => { kam.s = 4.3 + Math.sin(p * Math.PI) * .08; }); yield* wait(.3); }
        yield* wait(1.2); kam.eyes = 'blij'; yield* wait(1.2); kam.eyes = '';
        yield* backOff(4); stop(fog);
      } },
      'lens-likken': { run: function* () {
        yield* approach(4, 60, 380, H * .55, 4); kam.blur = 1;
        const smears = [];
        fx('screen', 0, (g) => { for (const s of smears) { const a = Math.max(0, .22 - (cur.t - s.t) * .02); g.strokeStyle = `rgba(230,240,255,${a})`; g.lineWidth = 34; g.lineCap = 'round';
          g.beginPath(); g.moveTo(s.x0, s.y0); g.quadraticCurveTo(s.cx, s.cy, s.x1, s.y1); g.stroke(); } });
        for (let k = 0; k < 3; k++) {
          kam.mouth = 1; let tip = null; const m = kp(40, 400), x0 = m.x, y0 = m.y;
          const tongue = fx('screen', 0, (g) => { if (!tip) return; g.strokeStyle = '#d8576a'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(tip.x, tip.y); g.stroke();
            g.strokeStyle = '#ef8a98'; g.lineWidth = 16; g.beginPath(); g.moveTo(x0, y0); g.lineTo(tip.x, tip.y - 6); g.stroke(); });
          const sx = x0 + (rnd() - .5) * 200;
          yield* tween(.7, p => { tip = { x: lerp(x0, sx, p), y: lerp(y0, y0 - 300, Math.sin(p * Math.PI)) }; });
          smears.push({ t: cur.t, x0, y0, cx: sx, cy: y0 - 380, x1: sx + 60, y1: y0 - 120 });
          stop(tongue); kam.mouth = 0; yield* wait(.6);
        }
        kam.eyes = 'blij'; yield* wait(1.5); kam.eyes = '';
        yield* backOff(4); yield* wait(4);
      } },
      'lens-breken': { run: function* () {
        yield* approach(3.2, 190, 250, H * .45, 3.5);
        yield* tween(.5, p => { kam.s = 3.2 - .3 * ez(p); });
        yield* tween(.14, p => { kam.s = 2.9 + 1 * p; });
        // crack!
        const hit = kp(60, 200), lines = [];
        for (let k = 0; k < 11; k++) { let x = hit.x, y = hit.y, a = k / 11 * Math.PI * 2 + rnd() * .3; const pts = [[x, y]];
          for (let s = 0; s < 6; s++) { a += (rnd() - .5) * .7; x += Math.cos(a) * (30 + rnd() * 70); y += Math.sin(a) * (30 + rnd() * 70); pts.push([x, y]); } lines.push(pts); }
        const t0 = cur.t;
        fx('screen', 0, (g) => { const a = cur.t - t0 < 6 ? 1 : Math.max(0, 1 - (cur.t - t0 - 6)); if (!a) return;
          if (cur.t - t0 < .12) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, 0, W, H); }
          g.save(); g.globalAlpha = a; g.lineJoin = 'round';
          for (const col of [['rgba(0,0,0,.45)', 4], ['rgba(255,255,255,.9)', 1.5]]) { g.strokeStyle = col[0]; g.lineWidth = col[1];
            for (const pts of lines) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); } }
          g.restore(); });
        const v = view({ glitch: 1 }); kam.eyes = 'groot'; emote('!', 1.5);
        yield* tween(.6, p => { v.glitch = 1 - p; shake(v, 8 * (1 - p)); }); cur.post = null;
        yield* backOff(3.5); emote('sweat', 3); yield* wait(4); kam.eyes = '';
      } },
      vuur: { run: function* () {
        kam.eyes = 'boos'; emote('angry', 1.2); yield* wait(1.2); kam.mouth = 1;
        const fire = particles('front', { until: cur.t + 10, emit: (ps) => { const m = kp(20, 395), f = kface();
            for (let k = 0; k < 7; k++) ps.push(P({ x: m.x, y: m.y, vx: f * (230 + rnd() * 200), vy: (rnd() - .5) * 90 - 20, life: .45 + rnd() * .45, r: 4 + rnd() * 6 })); },
          draw: (g, p, a) => { g.fillStyle = a < .25 ? '#fff6b0' : a < .5 ? '#ffc23a' : a < .75 ? '#ff6a1a' : `rgba(90,80,80,${1 - a})`; const r = p.r * (1 + a * 1.8); g.fillRect(p.x - r / 2, p.y - r / 2, r, r); } });
        const glow = fx('screen', 0, (g) => { if (cur.t > fire.born + 10) return; const m = kp(20, 395); const gr = g.createRadialGradient(m.x, m.y, 10, m.x, m.y, 380);
          gr.addColorStop(0, 'rgba(255,160,40,.28)'); gr.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
        yield* tween(10, () => { kam.x = (rnd() - .5) * 2; });
        kam.mouth = 0; kam.x = 0; yield* wait(1.2); stop(glow); stop(fire);
        const smoke = particles('front', { until: cur.t + 1.5, emit: (ps) => { if (rnd() < .3) { const m = kp(20, 395); ps.push(P({ x: m.x, y: m.y, vy: -30, vx: (rnd() - .5) * 10, life: 1.6 })); } },
          draw: (g, p, a) => { g.fillStyle = `rgba(120,120,130,${.5 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 5 + a * 10, 0, 7); g.fill(); } });
        kam.eyes = ''; emote('dots', 2.5); yield* wait(2.8); stop(smoke);
      } },
      bubbels: { run: function* () {
        kam.mouth = .35;
        const bub = particles('front', { until: cur.t + 11, emit: (ps) => { if (rnd() < .18) { const m = kp(20, 395); ps.push(P({ x: m.x, y: m.y, vx: kface() * (20 + rnd() * 40), vy: -25 - rnd() * 40, life: 2.5 + rnd() * 2, r: 4 + rnd() * 10, ph: rnd() * 6 })); } },
          draw: (g, p, a) => { const x = p.x + Math.sin(p.age * 3 + p.ph) * 8; g.strokeStyle = `rgba(220,240,255,${a > .95 ? 0 : .85})`; g.lineWidth = 2; g.beginPath(); g.arc(x, p.y, p.r, 0, 7); g.stroke();
            g.fillStyle = 'rgba(200,230,255,.15)'; g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x - p.r * .45, p.y - p.r * .5, 3, 3); } });
        emote('sparks', 3);
        yield* tween(11, p => { kam.mouth = .25 + .15 * Math.abs(Math.sin(p * 25)); });
        kam.mouth = 0; kam.eyes = 'blij'; yield* wait(3); kam.eyes = ''; stop(bub);
      } },
      scheet: { run: function* () {
        emote('dots', 2); yield* wait(2.2);
        emote('stink', 2.5); kam.sq = .96; yield* wait(.15); kam.sq = 1;
        const gas = particles('front', { until: cur.t + 2, emit: (ps) => { if (rnd() < .5) { const b = kp(770, 700); ps.push(P({ x: b.x, y: b.y, vx: -kface() * (20 + rnd() * 40), vy: -10 - rnd() * 20, life: 4 + rnd() * 2 })); } },
          draw: (g, p, a) => { g.fillStyle = `rgba(140,200,60,${.35 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 8 + a * 34, 0, 7); g.fill(); } });
        yield* wait(1.5); kam.face = -kface(); kam.eyes = 'groot'; emote('!?', 1.5); yield* wait(2);
        kam.eyes = 'triest'; kam.blush = true; emote('sweat', 3); yield* wait(3);
        kam.face = -kface(); yield* wait(1); kam.blush = false; kam.eyes = ''; stop(gas);
      } },
      bevriezen: { run: function* () {
        let ice = 0, cracks = 0;
        fx('front', 0, (g) => { if (ice <= 0) return; const top = kp(200, -40), f = kfeet(); const x0 = kx() - 95, y0 = top.y - 10, w = 190, h = f - y0 + 6;
          g.save(); g.globalAlpha = ice; g.fillStyle = 'rgba(170,225,255,.35)'; g.fillRect(x0, y0, w, h); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; g.strokeRect(x0, y0, w, h);
          g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x0 + 12, y0 + 12, 10, h * .5); g.fillRect(x0 + 28, y0 + 12, 5, h * .3);
          if (cracks) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < cracks * 6; k++) { const a = k * 1.7; g.moveTo(x0 + w / 2, y0 + h / 2); g.lineTo(x0 + w / 2 + Math.cos(a) * w * .6, y0 + h / 2 + Math.sin(a) * h * .45); } g.stroke(); }
          g.restore(); });
        kam.pose = 'stand';
        yield* tween(1.2, p => { kam.cold = p; ice = p; }); emote('snow', 7);
        yield* wait(6);
        yield* tween(1.2, p => { cracks = p; kam.x = (rnd() - .5) * 4; }); kam.x = 0;
        ice = 0;
        particles('front', { until: cur.t + .1, emit: (ps) => { for (let k = 0; k < 30; k++) ps.push(P({ x: kx() + (rnd() - .5) * 180, y: kfeet() - rnd() * 230, vx: (rnd() - .5) * 400, vy: -rnd() * 300, grav: 900, life: 1.2 })); },
          draw: (g, p, a) => { g.fillStyle = `rgba(200,235,255,${1 - a})`; g.fillRect(p.x, p.y, 7, 5); } });
        kam.pose = ''; yield* shiver(1, 4); yield* tween(2, p => { kam.cold = 1 - p; }); emote('dots', 1.5); yield* wait(1.5);
      } },
      zingen: { run: function* () {
        emote('notes', 11);
        yield* tween(11, p => { kam.mouth = Math.abs(Math.sin(p * 30)) * .9; kam.head = -.08 + Math.sin(p * 15) * .05; });
        kam.mouth = 0; kam.head = 0; yield* wait(1);
      } },
      rondjes: { run: function* () {
        let acc = 0;
        yield* tween(5, p => { acc += st.dt; const iv = lerp(.45, .07, p); if (acc > iv) { acc = 0; kam.face = -kface(); } });
        kam.eyes = 'spiraal'; emote('stars', 5);
        yield* tween(5, p => { kam.r = Math.sin(p * 14) * .14 * (1 - p); kam.x = Math.sin(p * 7) * 12 * (1 - p); });
        kam.r = 0; kam.x = 0; kam.eyes = ''; yield* wait(.8);
      } },
      dronken: { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1; kam.eyes = 'spiraal'; emote('stars', 15);
        yield* travel(d, 45, { rate: 4, each: () => { kam.r = Math.sin(cur.t * 2.3) * .13; kam.x = Math.sin(cur.t * 1.1) * 40; kam.face = Math.sin(cur.t * .7) > .85 ? -d : d; } });
        const x0 = kam.x, r0 = kam.r; kam.face = d;
        yield* tween(1.2, p => { kam.x = x0 * (1 - p); kam.r = r0 * (1 - p); }); kam.eyes = ''; emote('dots', 1.5); yield* wait(1.5);
      } },
      stip: { run: function* () {
        const hy = A.horY(W / 2) + 2, d = rnd() < .5 ? -1 : 1;
        kam.face = d; kam.pose = 'walk'; kam.rate = 4;
        yield* tween(11, p => { kam.s = lerp(1, .05, ez(p)); kam.feet = lerp(FEET, hy, ez(p)); kam.x = d * 50 * Math.sin(p * Math.PI); if (p > .15) kam.layer = 'mid'; });
        kam.pose = ''; yield* wait(2.5); kam.face = -d; kam.pose = 'walk';
        yield* tween(10, p => { kam.s = lerp(.05, 1, ez(p)); kam.feet = lerp(hy, FEET, ez(p)); kam.x = -d * 40 * Math.sin(p * Math.PI); if (p > .85) kam.layer = 'front'; });
        kam.pose = ''; kam.feet = null; kam.layer = 'front'; kam.x = 0;
      } },
      crash: { run: function* () {
        const v = view({ glitch: 0 });
        yield* tween(2, p => { v.glitch = p * 1.5; shake(v, 6 * p); });
        cur.post = null; cur.hide = true; kam.eyes = 'groot';
        emote('!?', 2);
        for (let k = 0; k < 6; k++) { kam.face = -kface(); yield* shiver(.7 + rnd() * .6, 3); }
        emote('sweat', 2.5); yield* wait(2.5);
        // reboot
        const t0 = cur.t;
        const boot = fx('screen', 0, (g) => { const a = cur.t - t0; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#c8c8c8'; g.font = '30px VT323, monospace';
          const lines = ['KAMIEL OS 95  (C) KAMIELLAND', '', 'GEHEUGEN TESTEN ... 640K OK', 'WOLKEN LADEN ...', 'LAMA ZOEKEN ... GEVONDEN', 'WERELD HERSTELLEN ...'];
          lines.forEach((l, i) => { if (a > i * .45) g.fillText(l, 60, 90 + i * 34); });
          const p = clamp((a - 2.2) / 1.6, 0, 1); g.strokeStyle = '#c8c8c8'; g.strokeRect(60, 330, 400, 26); g.fillRect(64, 334, 392 * p, 18); });
        yield* wait(4.2); stop(boot); cur.hide = false; kam.eyes = '';
        const v2 = view({ glitch: 1 }); yield* tween(.8, p => { v2.glitch = 1 - p; }); cur.post = null;
        emote('?', 2); yield* wait(2);
      } },
      tweeling: { run: function* () {
        const side = rnd() < .5 ? -1 : 1, a = actor({ cx: W / 2 + side * (W / 2 + 110), tint: 'tweeling', face: -side });
        yield* actorTo(a, W / 2 + kam.x + side * 230, 50);
        a.face = -side; kam.face = side;
        emote('?', 2); yield* wait(1); emote('?', 2, a); yield* wait(3);
        a.eyeT = 0; kam.eyes = 'groot'; a.eyes = 'groot'; yield* wait(3); kam.eyes = ''; a.eyes = '';
        emote('!', 1.4); emote('!', 1.4, a); yield* wait(2);
        const how = pick(['weg', 'stof', 'vlieg']);
        if (how === 'weg') { a.face = side; yield* actorTo(a, W / 2 + side * (W / 2 + 120), 60); }
        else if (how === 'stof') { a.eyes = 'dicht'; yield* tween(3, p => { a.dissolve = p; a.cx += (rnd() - .5) * 2; }); a.alpha = 0; }
        else { emote('sparks', 3, a); yield* tween(4, p => { a.feet = FEET - 700 * p * p; a.r = side * .4 * p; }); a.alpha = 0; }
        yield* wait(1.2); emote('!?', 2.5); yield* wait(2.5);
      } },
      mol: { run: function* () {
        const side = rnd() < .5 ? -1 : 1, front = () => kx() + kface() * 120;
        let mx = W / 2 + side * (W / 2 + 60), up = 0, mound = 1;
        const trail = [];
        fx('ground', 0, (g) => { for (const t of trail) { const a = Math.max(0, 1 - (cur.t - t.t) / 6) * mound; if (!a) continue; g.fillStyle = `rgba(92,64,40,${a})`;
          g.beginPath(); g.ellipse(t.x, FEET - 2, 16, 7, 0, Math.PI, 0); g.fill(); } });
        fx('back', 0, (g) => {
          g.fillStyle = `rgba(110,78,48,${mound})`; g.beginPath(); g.ellipse(mx, FEET + 2, 34, 18, 0, Math.PI, 0); g.fill();
          if (up > 0) { g.save(); g.beginPath(); g.rect(0, 0, W, FEET - 4); g.clip(); sprC(g, SP.mole, mx, FEET + 20 - up * 46, 4); g.restore(); }
          g.fillStyle = `rgba(92,64,40,${mound})`; for (let k = 0; k < 5; k++) g.fillRect(mx - 30 + k * 13, FEET - 6 - (k % 2) * 4, 7, 6);
        });
        kam.face = side; kam.head = .12;
        let acc = 0;
        yield* tween(5, p => { mx = lerp(W / 2 + side * (W / 2 + 60), front(), p); acc += st.dt; if (acc > .25) { acc = 0; trail.push({ x: mx, t: cur.t }); } kam.face = mx > kx() ? 1 : -1; });
        emote('?', 2); yield* wait(1.5);
        yield* tween(.8, p => { up = ez(p); }); yield* wait(1.5);
        emote('!', 1.5); kam.eyes = 'groot'; yield* wait(2); kam.eyes = ''; yield* wait(1.5);
        emote('heart', 1.5); yield* wait(2);
        yield* tween(.8, p => { up = 1 - ez(p); });
        yield* tween(2, p => { mound = 1 - p; }); kam.head = 0; emote('dots', 2); yield* wait(2);
      } },
      raket: { run: function* () {
        withOutfit(['astrohelm', 'astropak']); emote('sparks', 1); yield* wait(1.2);
        for (let k = 0; k < 3; k++) { emote('!', .6); yield* wait(.8); }
        const flame = particles('back', { emit: (ps) => { if (!fly) return; const f = { x: kx(), y: kfeet() };
            for (let k = 0; k < 6; k++) ps.push(P({ x: f.x + (rnd() - .5) * 50 * kam.s, y: f.y, vx: (rnd() - .5) * 60, vy: 180 + rnd() * 200, life: .35 + rnd() * .3, r: 5 + rnd() * 7 })); },
          draw: (g, p, a) => { g.fillStyle = a < .3 ? '#fff6b0' : a < .6 ? '#ffb02e' : `rgba(150,150,160,${.7 * (1 - a)})`; const r = p.r * (1 + a * 2); g.fillRect(p.x - r / 2, p.y - r / 2, r, r); } });
        let fly = true; kam.eyes = 'groot';
        yield* shiver(1.4, 4);
        yield* tween(3.2, p => { kam.y = 820 * p * p; }); fly = false;
        // a tiny flame on its way to the sun or the moon
        const target = A.sky() || { x: W * .78, y: 90 }; let dotP = 0;
        const trip = fx('screen', 0, (g) => { if (dotP <= 0 || dotP >= 1) return; const x = lerp(kx(), target.x, dotP), y = lerp(-10, target.y, Math.sqrt(dotP)) + (dotP < .1 ? 40 * (1 - dotP * 10) : 0);
          g.fillStyle = '#fff6b0'; g.fillRect(x - 2, y - 2, 4, 4); g.fillStyle = 'rgba(255,170,40,.7)'; g.fillRect(x - 1, y + 3, 2, 6); });
        yield* tween(7, p => { dotP = p; }); dotP = 1; stop(trip);
        fx('screen', 2, (g, age) => { const a = 1 - age / 2; g.fillStyle = `rgba(255,255,255,${a})`; sprC(g, SP.spark, target.x, target.y, 3 + age * 3); });
        yield* until(() => cur.t > 3.6 + 1.4 + 3.2 + 42, 45);
        // back to earth
        fly = true; kam.eyes = 'groot';
        yield* tween(4, p => { kam.y = 820 * (1 - ez(p)); });
        kam.y = 0; fly = false; kam.sq = .85; yield* wait(.2); kam.sq = 1; stop(flame);
        kam.eyes = 'spiraal'; emote('stars', 2.5); yield* wait(2.5); kam.eyes = ''; kam.outfit = null;
      } },
      zinkgat: { run: function* () {
        const f = kface(), hole = { wx: A.cam() + kam.x + f * 160, r: 0 };
        const hx = () => hole.wx - A.cam() + W / 2;
        fx('ground', 0, (g) => { if (hole.r <= 0) return; g.fillStyle = '#4a3220'; g.beginPath(); g.ellipse(hx(), FEET - 2, 70 * hole.r + 8, 18 * hole.r + 4, 0, 0, 7); g.fill();
          g.fillStyle = '#0b0705'; g.beginPath(); g.ellipse(hx(), FEET - 1, 64 * hole.r, 15 * hole.r, 0, 0, 7); g.fill(); });
        kam.eyes = 'groot'; emote('!', 1.5);
        yield* tween(2.2, p => { hole.r = ez(p); kam.x = (rnd() - .5) * 2; }); kam.x = 0;
        kam.eyes = ''; yield* walkTo(hx() - W / 2 - f * 105, 50); kam.face = f; kam.head = .16; emote('?', 2); yield* wait(2);
        const what = pick(['raket', 'ballon', 'ufo', 'object', 'gas', 'baken', 'val']);
        const clipHole = (g, draw) => { g.save(); g.beginPath(); g.rect(0, 0, W, FEET - 1); g.clip(); draw(); g.restore(); };
        if (what === 'raket' || what === 'ballon' || what === 'ufo') {
          const s = SP[{ raket: 'rocket', ballon: 'balloon', ufo: 'ufo' }[what]], u = what === 'ufo' ? 6 : 5;
          let y = FEET + 40, x = hx(), beam = 0;
          fx('back', 0, (g) => clipHole(g, () => {
            if (what === 'ballon') { g.strokeStyle = '#eee'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y + 24); g.quadraticCurveTo(x + 10, y + 60, x, y + 90); g.stroke(); }
            if (beam) { g.fillStyle = `rgba(150,240,255,${.25 * beam})`; g.beginPath(); g.moveTo(x - 20, y + 20); g.lineTo(x + 20, y + 20); g.lineTo(kx() + 70, FEET); g.lineTo(kx() - 70, FEET); g.closePath(); g.fill(); }
            sprC(g, s, x, y, u);
            if (what === 'raket') { g.fillStyle = rnd() < .5 ? '#ffb02e' : '#fff6b0'; g.fillRect(x - 6, y + 32, 12, 14 + rnd() * 14); }
          }));
          kam.head = -.15;
          if (what === 'raket') { emote('!', 1.5); yield* tween(4, p => { y = lerp(FEET + 40, -120, p * p); }); }
          else if (what === 'ballon') { emote('heart', 2); yield* tween(10, p => { y = lerp(FEET + 40, -140, p); x = hx() + Math.sin(p * 9) * 30; kam.head = -.1 - .2 * p; }); }
          else {
            yield* tween(3, p => { y = lerp(FEET + 40, 200, ez(p)); }); kam.eyes = 'groot';
            yield* tween(1, p => { beam = p; x = lerp(hx(), kx(), p); }); emote('sweat', 4);
            yield* tween(3, p => { kam.y = 26 * Math.sin(p * Math.PI); x = kx() + Math.sin(p * 9) * 10; }); kam.y = 0; beam = 0;
            const x0 = x; yield* tween(1.4, p => { x = x0 + 600 * p * p; y = 200 - 320 * p * p; }); kam.eyes = '';
          }
          kam.head = 0; emote('!?', 2); yield* wait(2);
        } else if (what === 'object') {
          const pool = A.OBJ.filter(o => o.kind === 'grond' && !o.sign && !o.tv);
          if (pool.length) {
            const o = pick(pool), h = 120, w = h * o.size[0] / o.size[1]; let y = FEET + 10, x = hx();
            const it = fx('back', 0, (g) => { if (!A.ready(o.img)) return; clipHole(g, () => g.drawImage(o.img, x - w / 2, y - h, w, h)); });
            kam.eyes = 'groot'; yield* tween(3, p => { y = lerp(FEET + 10 + h * .2, FEET - 30, ez(p)); });
            const lx = x - f * 160; yield* tween(1, p => { x = lerp(hx(), lx, p); y = FEET - 30 - Math.sin(p * Math.PI) * 60 + 30 * p; });
            stop(it); A.addItem(o, x - W / 2, h); kam.eyes = '';
            emote('!', 1.5); yield* wait(2);
          }
        } else if (what === 'gas') {
          const gas = particles('back', { until: cur.t + 40, emit: (ps) => { if (rnd() < .35) ps.push(P({ x: hx() + (rnd() - .5) * 80, y: FEET - 6, vx: (rnd() - .5) * 30, vy: -30 - rnd() * 40, life: 3 + rnd() * 3 })); },
            draw: (g, p, a) => { g.fillStyle = `rgba(120,210,80,${.3 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 10 + a * 40, 0, 7); g.fill(); } });
          yield* wait(3); kam.eyes = 'spiraal'; kam.head = 0; emote('stars', 40);
          yield* tween(40, p => { kam.r = Math.sin(p * 40) * .12; kam.x = hx() - W / 2 - f * 105 + Math.sin(p * 20) * 16; });
          stop(gas); kam.r = 0; kam.eyes = '';
        } else if (what === 'baken') {
          const beacon = fx('back', 0, (g) => { const x = hx(), fl = .8 + .2 * Math.sin(cur.t * 20);
            const gr = g.createLinearGradient(x - 26, 0, x + 26, 0); gr.addColorStop(0, 'rgba(120,255,255,0)'); gr.addColorStop(.5, `rgba(220,255,255,${.85 * fl})`); gr.addColorStop(1, 'rgba(120,255,255,0)');
            g.fillStyle = gr; g.fillRect(x - 26, 0, 52, FEET);
            for (let k = 0; k < 8; k++) { const yy = (FEET - ((cur.t * 90 + k * 70) % FEET)); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x - 4 + Math.sin(k + cur.t) * 10, yy, 6, 6); } });
          kam.head = -.25; kam.eyes = 'groot'; emote('sparks', 41); yield* wait(3); kam.eyes = 'blij';
          yield* wait(40); stop(beacon); kam.head = 0; kam.eyes = '';
        } else {   // falls in and comes out of the ground in the next scene
          yield* walkTo(hx() - W / 2, 60); kam.clipY = FEET - 1; kam.eyes = 'groot'; emote('!', 1);
          yield* tween(.6, p => { kam.feet = FEET + 300 * p * p; }); kam.hide = true;
          const d = f; yield* travel(d, 600, { pose: '' });
          hole.wx = A.cam(); kam.x = 0;
          yield* wait(.6); kam.hide = false;
          yield* tween(.7, p => { kam.feet = FEET + 300 * (1 - ez(p)); }); kam.feet = null; kam.clipY = null; yield* hop(40, .4);
          kam.eyes = 'spiraal'; emote('stars', 2.5); yield* wait(2.5); kam.eyes = '';
        }
        kam.head = 0;
        if (kam.x !== 0) yield* walkTo(0, 50);
        yield* tween(1.5, p => { hole.r = 1 - ez(p); }); hole.r = 0;
      } },
      // a housemate (sometimes two) whizzes past on a little cloud, casually, high in the sky
      wolkdier: { can: () => PETS.some(p => !(cfg.off || []).includes(p)), run: function* () {
        const on = PETS.filter(p => !(cfg.off || []).includes(p)); if (!on.length) return;
        const d = rnd() < .5 ? -1 : 1, riders = [pick(on)];
        if (on.length > 1 && rnd() < .35) riders.push(pick(on.filter(p => p !== riders[0])));
        const flights = riders.map((n, i) => {
          const a = pet(n, -d); hold(a, i === 0 && rnd() < .5 ? 'lie' : 'sit'); a.face = d; a.layer = 'back'; a.noShadow = true;
          const fl = { a, x: W / 2 - d * (W / 2 + 160), y: 120 + rnd() * 110, delay: i * (1.5 + rnd() * 2.5), secs: 8 + rnd() * 5, puffs: [], seed: rnd() * 500 };
          a.cx = fl.x; a.feet = fl.y - 6;
          fx('back', 0, (g) => { const x = fl.x, y = fl.y;
            for (const pf of fl.puffs) { const k = Math.min(1, (cur.t - pf.t) / .7); g.fillStyle = `rgba(255,255,255,${.6 * (1 - k)})`; const z = Math.round(6 + 10 * k); g.fillRect(Math.round(pf.x - z / 2), Math.round(pf.y - z / 2), z, z); }
            sprC(g, SP.cloud, x, y + 12, 8.5, d > 0); });
          return fl;
        });
        kam.head = -.2; kam.face = d * -1;
        yield* par(...flights.map(fl => (function* () {
          yield* wait(fl.delay); const x0 = fl.x, x1 = W / 2 + d * (W / 2 + 180); let lastPuff = 0;
          const y0 = fl.y;
          yield* tween(fl.secs, p => { fl.x = lerp(x0, x1, p + (nz(fl.seed + p * 3) - .5) * .06); fl.y = y0 + (nz(fl.seed + 40 + p * 2.5) - .5) * 70; const bob = (nz(fl.seed + 90 + cur.t * .9) - .5) * 8; fl.a.cx = fl.x; fl.a.feet = fl.y - 6 + bob;
            if (cur.t - lastPuff > .3) { lastPuff = cur.t; fl.puffs.push({ x: fl.x - d * 88, y: fl.y + 12 + bob, t: cur.t }); if (fl.puffs.length > 12) fl.puffs.shift(); }
            if (Math.abs(fl.x - kx()) < 60) kam.face = d; });
          fl.a.alpha = 0;
        })()), (function* () { yield* wait(1.2); kam.eyes = 'groot'; emote('!?', 1.6); yield* wait(2.4); kam.eyes = ''; })());
        kam.head = 0; emote('dots', 1.5); yield* wait(1.6);
      } },
      // full moon: the housemates come out, sit in a row and stare at the moon; the dogs howl, the cats puff up and their eyes glow,
      // Dobby thumps. Then, all at once, they turn their heads to Kamiel. And then it's over, as if nothing happened.
      'volle-maan': { can: () => A.night(), long: true, run: function* () {
        const on = PETS.filter(p => !(cfg.off || []).includes(p)); if (!on.length) return;
        const mo = (A.moon && A.moon()) || { x: W * .62, y: 120 };
        let glow = 0, stareAll = 0;
        fx('sky', 0, (g) => { if (glow <= 0) return; const gr = g.createRadialGradient(mo.x, mo.y, 12, mo.x, mo.y, 260);
          gr.addColorStop(0, `rgba(225,232,255,${.38 * glow})`); gr.addColorStop(1, 'rgba(225,232,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
        kam.head = -.18; yield* tween(5, p => { glow = ez(p); });
        kam.eyes = 'groot'; emote('?', 2);
        const crew = on.slice(0, 5).map((n, i) => { const side = i % 2 ? 1 : -1; return { a: pet(n, side), n, x: kx() + side * (115 + Math.floor(i / 2) * 92) }; });
        const eyesGlow = fx('front', 0, (g) => { for (const c of crew) { if (!(CATS2.includes(c.n) || stareAll) || c.a.alpha <= 0) continue;
          const h = A.petPoint(c.a, 'head'), f = c.a.face > 0 ? 1 : -1, k = CATS2.includes(c.n) ? 1 : stareAll;
          g.fillStyle = `rgba(200,255,120,${.85 * k})`; g.shadowColor = 'rgba(200,255,120,.9)'; g.shadowBlur = 8;
          g.fillRect(h.x + f * 2 - 5, h.y - 2, 3, 3); g.fillRect(h.x + f * 2 + 3, h.y - 2, 3, 3); g.shadowBlur = 0; } });
        yield* par(...crew.map((c, i) => (function* () { yield* wait(i * .9); yield* petTo(c.a, c.x, PET[c.n].run * .55); hold(c.a, 'sit'); c.a.face = mo.x > c.a.cx ? 1 : -1; })()));
        // the strange part
        const howls = [];
        const waves = fx('back', 0, (g) => { for (const w of howls) { const age = cur.t - w.t; if (age > 2.2) continue; const a = 1 - age / 2.2;
          g.strokeStyle = `rgba(230,236,255,${.5 * a})`; g.lineWidth = 2; const ang = Math.atan2(mo.y - w.y, mo.x - w.x);
          for (let k = 0; k < 3; k++) { const r = 14 + age * 70 + k * 12; g.beginPath(); g.arc(w.x, w.y, r, ang - .35, ang + .35); g.stroke(); } } });
        yield* tween(14, p => {
          for (const c of crew) {
            if (DOGS.includes(c.n)) { const ph = (cur.t * .45 + c.x * .01) % 1; c.a.r = (c.a.face > 0 ? -1 : 1) * (ph < .55 ? .38 * Math.sin(ph / .55 * Math.PI) : 0);
              if (ph > .1 && ph < .12 && (!c.lastH || cur.t - c.lastH > 1)) { c.lastH = cur.t; const h = A.petPoint(c.a, 'head'); howls.push({ x: h.x, y: h.y - 6, t: cur.t }); } }
            else if (CATS2.includes(c.n)) { c.a.sx = 1.08 + .05 * Math.sin(cur.t * 1.3); c.a.sq = 1.06; c.a.r = Math.sin(cur.t * 9 + c.x) * .02; }
            else { const ph = (cur.t * 1.4) % 1; c.a.lift = ph < .2 ? Math.sin(ph / .2 * Math.PI) * 6 : 0; }
          }
          kam.x = Math.sin(cur.t * 17) * .8 * p;
        });
        for (const c of crew) { c.a.r = 0; c.a.lift = 0; }
        // silence. They all turn their heads to Kamiel at the same moment.
        yield* wait(1.2);
        for (const c of crew) c.a.face = kx() > c.a.cx ? 1 : -1;
        stareAll = 1; kam.eyes = 'groot'; emote('sweat', 4); yield* shiver(2.5, 4);
        yield* wait(1.5);
        stareAll = 0; for (const c of crew) { c.a.sx = 1; c.a.sq = 1; }
        stop(waves); stop(eyesGlow);
        emote('!?', 2); kam.head = 0; yield* tween(3, p => { glow = 1 - p; });
        yield* par(...crew.map((c, i) => (function* () { yield* wait(i * .5); hold(c.a, null); yield* petLeave(c.a, c.x < kx() ? -1 : 1, PET[c.n].run); })()));
        kam.eyes = ''; kam.x = 0;
      } },
      // a nightmare on a full-moon night: Kamiel dozes off, and the world turns. Eyes open in the sky, everything loses its
      // colour, something tall stands far away, and every time the picture flickers it is closer. Then he wakes up.
      nachtmerrie: { can: () => A.night(), long: true, run: function* () {
        kam.eyes = 'dicht'; kam.head = .12; emote('zzz', 5); yield* wait(4.5);
        let k = 0, flick = 0, black = 0;
        const eyes = [];
        for (let i = 0; i < 16; i++) eyes.push({ x: 40 + Math.random() * (W - 80), y: 40 + Math.random() * 300, s: .5 + Math.random() * .9, open: 0, at: 4 + Math.random() * 18, blink: 0, nb: 2 + Math.random() * 5, vein: Math.random() * 100 });
        // the grade: no colour, deep shadows, dried-blood red, a slow pulse, and the picture creeping a little
        cur.post = (g, pc) => {
          const pulse = .5 + .5 * Math.sin(cur.t * 1.1);
          g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
          if (g.filter !== undefined) g.filter = `grayscale(${.85 * k}) contrast(${1 + .35 * k}) brightness(${1 + .15 * k - .07 * k * pulse - .5 * flick})`;
          const j = k * (Math.random() < .08 ? 3 : .6);
          g.drawImage(pc, (Math.random() - .5) * j, (Math.random() - .5) * j); g.filter = 'none';
          g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(190,${Math.round(70 + 60 * (1 - k))},${Math.round(70 + 60 * (1 - k))},${.28 * k})`; g.fillRect(0, 0, W, H);
          g.globalCompositeOperation = 'source-over';
          const v = g.createRadialGradient(W / 2, H * .55, H * (.28 - .08 * k), W / 2, H * .55, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${.72 * k})`);
          g.fillStyle = v; g.fillRect(0, 0, W, H);
          if (black > 0) { g.fillStyle = `rgba(0,0,0,${black})`; g.fillRect(0, 0, W, H); }
          g.restore();
        };
        // the eyes in the sky: they open slowly, follow Kamiel, and blink when you don't expect it
        fx('sky', 0, (g) => {
          for (const e of eyes) {
            if (cur.t < e.at) continue;
            e.open = Math.min(1, e.open + st.dt / 3);
            e.nb -= st.dt; if (e.nb < 0) { e.blink = .25; e.nb = 3 + Math.random() * 7; }
            if (e.blink > 0) e.blink -= st.dt;
            const o = e.open * (e.blink > 0 ? Math.abs(e.blink - .125) / .125 : 1) * k; if (o <= .02) continue;
            const w = 46 * e.s, h = 17 * e.s * o, cx = e.x, cy = e.y;
            g.save(); g.beginPath(); g.moveTo(cx - w, cy); g.quadraticCurveTo(cx, cy - h * 2, cx + w, cy); g.quadraticCurveTo(cx, cy + h * 2, cx - w, cy); g.closePath();
            g.fillStyle = '#d8cdb8'; g.fill(); g.clip();
            g.strokeStyle = 'rgba(150,20,20,.5)'; g.lineWidth = 1;
            for (let v = 0; v < 5; v++) { g.beginPath(); const a = v * 1.3 + e.vein; g.moveTo(cx + Math.cos(a) * w, cy + Math.sin(a) * h); g.quadraticCurveTo(cx + Math.cos(a + .4) * w * .5, cy, cx + Math.cos(a) * w * .35, cy + Math.sin(a) * h * .3); g.stroke(); }
            const tx = kx() - cx, ty = (FEET - 150) - cy, d = Math.hypot(tx, ty) || 1, px = cx + tx / d * w * .32, py = cy + ty / d * h * .5;
            g.fillStyle = '#3a0d0a'; g.beginPath(); g.arc(px, py, 13 * e.s, 0, 7); g.fill();
            g.fillStyle = '#000'; g.beginPath(); g.arc(px, py, 6 * e.s, 0, 7); g.fill();
            g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(px - 4 * e.s, py - 5 * e.s, 2.5 * e.s, 2.5 * e.s);
            g.restore();
          }
        });
        // the world twitches now and then
        cur.itemOff = (it, layer, sx) => k > .5 && Math.sin(cur.t * 3 + sx) > .985 ? { r: (Math.random() - .5) * .08, y: (Math.random() - .5) * 3 } : null;
        // the tall shape: far away, then nearer every time the picture flickers
        const shape = { x: W * .92, s: .35, on: false };
        fx('ground', 0, (g) => { if (k <= 0) return; const fg = g.createLinearGradient(0, FEET - 260, 0, FEET + 20); fg.addColorStop(0, 'rgba(150,120,120,0)'); fg.addColorStop(.7, `rgba(190,160,160,${.55 * k})`); fg.addColorStop(1, `rgba(120,100,100,${.2 * k})`); g.fillStyle = fg; g.fillRect(0, FEET - 260, W, 280); });
        fx('back', 0, (g) => { if (!shape.on) return; const hgt = 330 * shape.s, wd = 46 * shape.s, x = shape.x, y = FEET + 4;
          g.fillStyle = 'rgba(4,2,4,.94)'; g.beginPath(); g.moveTo(x - wd * .5, y); g.lineTo(x - wd * .32, y - hgt * .78); g.quadraticCurveTo(x - wd * .5, y - hgt, x, y - hgt); g.quadraticCurveTo(x + wd * .5, y - hgt, x + wd * .32, y - hgt * .78); g.lineTo(x + wd * .5, y); g.closePath(); g.fill();
          g.strokeStyle = 'rgba(4,2,4,.94)'; g.lineWidth = Math.max(2, 5 * shape.s);
          for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * wd * .3, y - hgt * .72); g.quadraticCurveTo(x + sd * wd * .9, y - hgt * .4, x + sd * wd * .7, y - hgt * .12); g.stroke(); }
          g.fillStyle = 'rgba(255,235,225,.95)'; g.shadowColor = 'rgba(255,60,40,.9)'; g.shadowBlur = 6; g.fillRect(x - wd * .16, y - hgt * .9, Math.max(1.5, 3 * shape.s), Math.max(1.5, 3 * shape.s)); g.fillRect(x + wd * .08, y - hgt * .9, Math.max(1.5, 3 * shape.s), Math.max(1.5, 3 * shape.s)); g.shadowBlur = 0; });
        yield* tween(6, p => { k = ez(p); });
        kam.eyes = 'groot'; kam.head = 0; emote('!', 1.5); yield* shiver(2, 3);
        const flicker = function* () { yield* tween(.12, p => { flick = p; }); black = 1; yield* wait(.35 + Math.random() * .3); black = 0; yield* tween(.25, p => { flick = 1 - p; }); };
        yield* wait(5); yield* flicker(); shape.on = true;
        kam.face = 1; kam.head = .1; emote('sweat', 30);
        yield* wait(6); yield* flicker(); shape.x = W * .78; shape.s = .6;
        yield* wait(5); yield* flicker(); shape.x = W * .66; shape.s = .9;
        kam.x = -20; yield* shiver(1.5, 5);
        yield* wait(3); yield* flicker(); shape.x = kx() + 70; shape.s = 1.15;
        // all the eyes wide open at once
        for (const e of eyes) { e.at = 0; e.open = 1; e.blink = 0; e.nb = 99; }
        yield* wait(1.4);
        black = 1; yield* wait(.8);
        // and he wakes up
        cur.post = null; cur.itemOff = null; shape.on = false; black = 0; k = 0;
        const flash = fx('screen', .6, (g, age) => { g.fillStyle = `rgba(255,255,255,${1 - age / .6})`; g.fillRect(0, 0, W, H); });
        kam.x = 0; kam.eyes = 'groot'; emote('!?', 2.5); yield* hop(30, .35); yield* shiver(2, 3);
        yield* wait(1); kam.eyes = 'triest'; emote('sweat', 3); yield* wait(3); kam.eyes = '';
      } },
      // tap on the moon: Kamiel sets up his telescope, looks, and shows what there is to see tonight
      /* ---------- bedtime: every evening a different little ritual, ending in bed when the screen goes off ---------- */
      bedtijd: { max: 2700, run: function* () {
        const B = A.bed; if (!B) return;
        const total = Math.max(150, B.secsLeft()), r = seeded(ymd(A.now()) + 'bed');
        const G = B.geom ? B.geom() : { HX: 330, DOOR: 266, SPOT: 95 }, HX = G.HX, DOOR = G.DOOR, SPOT = G.SPOT;   // house middle, its door and where Kamiel stands (kam.x)
        B.house = A.cam() + HX; B.a = 0; B.door = 0; B.light = 0; B.shadow = 0; B.zzz = 0; B.lantern = 0; B.save();
        // the house appears, with a little sparkle
        kam.face = 1; emote('!', 1.6);
        particles('front', { dur: 3, until: 1.8, emit: (ps) => { if (rnd() < .6) ps.push(P({ x: W / 2 + HX + (rnd() - .5) * 260, y: FEET - rnd() * 300, vy: -20, life: 1.2 })); },
          draw: (g, p, k) => { g.fillStyle = `rgba(255,240,180,${1 - k})`; g.fillRect(p.x - 2, p.y - 2, 4, 4); g.fillRect(p.x - 6, p.y, 12, 1); g.fillRect(p.x, p.y - 6, 1, 12); } });
        yield* tween(2.4, p => { B.a = ez(p); });
        kam.eyes = 'blij'; emote('hearts', 2); yield* wait(2); kam.eyes = '';
        yield* walkTo(SPOT, 50); kam.face = -1; yield* wait(1);
        // what tonight looks like: a few things from the list, in a different order every evening
        const pool = ['tanden', 'melk', 'boek', 'sterren', 'dieren', 'schaapjes', 'kussen', 'gapen', 'maan', 'lantaarn'].concat(G.own ? [] : ['bloemen']);   // your own house has no flower box
        for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        const k = clamp(Math.round((total - 140) / 170), 2, 6), acts = ['muts'].concat(pool.slice(0, k));
        if (r() < .5 && acts.length > 2) [acts[0], acts[1]] = [acts[1], acts[0]];   // sometimes the nightcap comes a bit later
        const per = Math.max(20, (total - 30 - 2.4 - 6 - 75) / acts.length);
        A.log && A.log('event', `Bedtijd: ${acts.join(', ')}.`);
        for (const a of acts) { yield* (BEDACT[a] || BEDACT.gapen)(per, B, SPOT, HX); kam.pose = ''; kam.head = 0; kam.mouth = 0; kam.x = SPOT; kam.face = -1; }
        // the end: in through the door, the light on for a bit (he makes his bed), out, and asleep
        yield* walkTo(DOOR, 45); kam.face = 1;
        yield* tween(1.2, p => { B.door = ez(p); });
        yield* tween(2, p => { kam.s = 1 - .15 * p; kam.alpha = 1 - p; kam.x = DOOR + 18 * p; });
        kam.hide = true; B.light = 1;
        yield* tween(1.2, p => { B.door = 1 - ez(p); });
        B.shadow = 1; yield* wait(16); B.shadow = 0;       // the shadow of a blanket being shaken out, behind the curtains
        yield* wait(8);
        yield* tween(2, p => { B.light = 1 - p; });
        B.zzz = 1; B.mode = 'slaapt'; B.save();
        A.log && A.log('event', 'Kamiel ligt in zijn bed. Slaapwel!');
        yield* wait(2);
      } },
      opstaan: { max: 120, run: function* () {
        const B = A.bed; if (!B || !B.house) return;
        const G = B.geom ? B.geom() : { HX: 330, DOOR: 266, SPOT: 95 }, HX = B.house - A.cam(), DOOR = HX - (G.HX - G.DOOR);
        kam.hide = true; B.zzz = 0; B.a = 1;
        yield* tween(1.5, p => { B.light = p; }); yield* wait(2.5);
        yield* tween(1, p => { B.door = ez(p); });
        kam.hide = false; kam.x = DOOR + 18; kam.face = -1; withOutfit(['slaapmuts']);
        yield* tween(1.6, p => { kam.alpha = p; kam.s = .85 + .15 * p; kam.x = DOOR + 18 - 30 * p; });
        yield* tween(1, p => { B.door = 1 - ez(p); B.light = 1 - p; });
        yield* walkTo(HX - (G.HX - G.SPOT), 40); kam.face = -1;
        // a big stretch and a yawn
        yield* tween(1.6, p => { const e = ez(p); kam.sq = 1 + .16 * e; kam.sx = 1 - .07 * e; kam.head = -.16 * e; }); kam.eyes = 'dicht'; kam.mouth = .8;
        yield* wait(1.6); kam.mouth = 0;
        yield* tween(1, p => { const e = ez(p); kam.sq = 1.16 - .16 * e; kam.sx = .93 + .07 * e; kam.head = -.16 * (1 - e); });
        kam.eyes = ''; yield* wait(1);
        kam.outfit = null; emote('sparks', 1.6); yield* wait(1.2);
        kam.eyes = 'blij'; emote('hearts', 2); yield* wait(1.5);
        yield* tween(2.2, p => { B.a = 1 - p; });
        B.house = null; B.mode = ''; B.save();
        yield* walkTo(0, 55); kam.eyes = '';
        A.log && A.log('event', 'Goeiemorgen! Kamiel is opgestaan.');
      } },
      telescoop: { run: function* () {
        const mo = (A.moon && A.moon()) || { x: W * .7, y: 110 }, side = mo.x > kx() ? 1 : -1;
        const sc = { x: kx() + side * 70, a: 0, up: 0 };
        fx('back', 0, (g) => {
          if (sc.a <= 0) return; g.save(); g.globalAlpha = sc.a;
          const bx = sc.x, by = FEET - 4, top = by - 92 * sc.up;
          g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; [-16, 0, 16].forEach(dx => { g.beginPath(); g.moveTo(bx + dx, by); g.lineTo(bx, top); g.stroke(); });
          const ang = Math.atan2(mo.y - top, mo.x - bx) * sc.up + (1 - sc.up) * -.2;
          g.translate(bx, top); g.rotate(ang);
          g.fillStyle = '#b8862e'; g.fillRect(-46, -7, 92, 14); g.fillStyle = '#e8c46a'; g.fillRect(-46, -7, 92, 3);
          g.fillStyle = '#2a2016'; g.fillRect(40, -9, 10, 18); g.fillStyle = '#5a4a3a'; g.fillRect(-56, -4, 12, 8);
          g.restore();
        });
        kam.eyes = 'blij'; emote('!', 1.2);
        yield* tween(1, p => { sc.a = p; }); yield* tween(1.2, p => { sc.up = ez(p); });
        yield* walkTo(sc.x - kx() + kam.x - side * 62, 60); kam.face = side;
        kam.head = .25; kam.eyes = 'dicht'; yield* wait(1.4);
        kam.eyes = 'groot'; emote('sparks', 2);
        if (A.openTelescope) A.openTelescope();
        yield* wait(9);
        kam.head = 0; kam.eyes = 'blij'; emote('hearts', 2); yield* wait(1.5);
        yield* tween(1, p => { sc.up = 1 - ez(p); }); yield* tween(.8, p => { sc.a = 1 - p; });
        kam.eyes = ''; if (kam.x) yield* walkTo(0, 50);
      } },
      wolkrit: { walk: true, run: function* () {
        const d = rnd() < .5 ? -1 : 1, img = A.CL.length ? pick(A.CL).img : null;
        const cl = { x: kx(), y: -120, w: 300 };
        fx('front', 0, (g) => { if (img && A.ready(img)) { const h = cl.w * img.height / img.width; g.drawImage(img, cl.x - cl.w / 2, cl.y - h * .35, cl.w, h); } else sprC(g, SP.cloud, cl.x, cl.y, 15); });
        kam.head = -.25; emote('?', 2);
        yield* tween(3.5, p => { cl.y = lerp(-120, FEET - 12, ez(p)); cl.x = kx(); }); kam.head = 0;
        kam.eyes = 'blij'; yield* hop(40, .45); emote('sparks', 2);
        yield* tween(2.5, p => { kam.y = 150 * ez(p); cl.y = FEET - 12 - kam.y; });
        yield* travel(d, 120, { pose: '', each: () => { kam.y = 150 + Math.sin(cur.t * 3) * 6; cl.y = FEET - 12 - kam.y; cl.x = kx(); } });
        yield* tween(2.5, p => { kam.y = 150 * (1 - ez(p)); cl.y = FEET - 12 - kam.y; });
        kam.y = 0; yield* hop(30, .4); kam.eyes = '';
        const y0 = cl.y; yield* tween(4, p => { cl.y = y0 - 760 * ez(p); cl.x = kx() - d * 200 * p; });
      } },
      rave: { run: function* () {
        withOutfit(['zonnebril']); let on = 0;
        fx('screen', 0, (g) => {
          if (!on) return; const tt = cur.t;
          g.fillStyle = `rgba(10,0,30,${.55 * on})`; g.fillRect(0, 0, W, H);
          g.save(); g.globalCompositeOperation = 'lighter'; g.lineWidth = 3;
          const cols = ['#ff2bd6', '#2bf5ff', '#7dff2b', '#ffe12b'];
          for (let k = 0; k < 8; k++) { const ox = k % 2 ? W - 60 : 60, a = Math.PI / 2 + Math.sin(tt * (1 + k * .17) + k) * .9;
            g.strokeStyle = cols[k % 4]; g.globalAlpha = .55 * on; g.beginPath(); g.moveTo(ox, -10); g.lineTo(ox + Math.cos(a) * 1200, -10 + Math.sin(a) * 1200); g.stroke(); }
          g.globalAlpha = on; for (let k = 0; k < 3; k++) { g.fillStyle = cols[(k + Math.floor(tt * 2)) % 4] + '44'; g.beginPath(); g.ellipse(W / 2 + Math.sin(tt * 1.3 + k * 2) * 330, FEET - 4, 110, 22, 0, 0, 7); g.fill(); }
          g.restore();
          if (Math.floor(tt * 4) % 4 === 0 && (tt * 4) % 1 < .25) { g.fillStyle = `rgba(255,255,255,${.18 * on})`; g.fillRect(0, 0, W, H); }
        });
        yield* tween(2, p => { on = p; }); emote('notes', 42);
        yield* tween(41, p => { const b = p * 41 / .47, ph = b % 1; kam.y = Math.abs(Math.sin(ph * Math.PI)) * 16; kam.face = Math.floor(b / 2) % 2 ? 1 : -1;
          kam.head = Math.sin(ph * Math.PI * 2) * .14; kam.r = Math.sin(p * 41 * 5) * .07; });
        kam.y = 0; kam.head = 0; kam.r = 0;
        yield* tween(2, p => { on = 1 - p; }); kam.outfit = null;
      } },
      upsidedown: { run: function* () {
        let on = 0; const spores = [];
        for (let k = 0; k < 90; k++) spores.push({ x: rnd() * W, y: rnd() * H, s: 1 + rnd() * 2.5, v: 6 + rnd() * 14, ph: rnd() * 6 });
        let flash = 0;
        fx('screen', 0, (g) => { if (!on) return;
          g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(${lerp(255, 70, on) | 0},${lerp(255, 80, on) | 0},${lerp(255, 120, on) | 0},1)`; g.fillRect(0, 0, W, H); g.restore();
          g.fillStyle = `rgba(120,0,20,${.18 * on})`; g.fillRect(0, 0, W, H);
          if (flash > 0) { g.fillStyle = `rgba(255,40,40,${flash * .35})`; g.fillRect(0, 0, W, H * .45); flash -= st.dt * 3; } else if (rnd() < .006) flash = 1;
          g.fillStyle = `rgba(230,230,240,${.55 * on})`;
          for (const s of spores) { s.y -= s.v * st.dt; if (s.y < -5) s.y = H + 5; g.fillRect(s.x + Math.sin(cur.t + s.ph) * 8, s.y, s.s, s.s); } });
        yield* tween(3, p => { on = p; kam.cold = p * .5; });
        kam.eyes = 'groot'; emote('!?', 2);
        for (let k = 0; k < 10; k++) { kam.face = -kface(); yield* shiver(1.5 + rnd() * 1.5, 2); if (k === 4) emote('sweat', 4); }
        yield* until(() => cur.t > 43, 30);
        yield* tween(2.5, p => { on = 1 - p; kam.cold = .5 * (1 - p); }); kam.eyes = ''; emote('dots', 1.5);
      } },
      vuurwerk: { run: function* () {
        let dark = 0; const bursts = [];
        fx('sky', 0, (g) => { if (dark) { g.fillStyle = `rgba(0,0,25,${.55 * dark})`; g.fillRect(0, 0, W, H); } });
        fx('screen', 0, (g) => {
          if (cur.t < 44 && rnd() < .1) bursts.push({ x: 80 + rnd() * (W - 160), y: 60 + rnd() * 190, t: 0, hue: Math.floor(rnd() * 360), n: 24 + Math.floor(rnd() * 20), up: .7 });
          for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i]; b.t += st.dt; if (b.t > b.up + 2.4) { bursts.splice(i, 1); continue; }
            if (b.t < b.up) { const p = b.t / b.up; g.fillStyle = '#ffe9b0'; g.fillRect(b.x - 1, lerp(FEET - 40, b.y, p), 2, 6); continue; }
            const a = b.t - b.up, rad = 10 + a * 70, fade = Math.max(0, 1 - a / 2.4); g.fillStyle = `hsla(${b.hue},95%,${60 + 20 * fade}%,${fade})`;
            for (let k = 0; k < b.n; k++) { const an = k / b.n * Math.PI * 2; g.fillRect(b.x + Math.cos(an) * rad, b.y + Math.sin(an) * rad + a * a * 14, 4, 4); g.fillRect(b.x + Math.cos(an) * rad * .7, b.y + Math.sin(an) * rad * .7 + a * a * 14, 2, 2); } } });
        yield* tween(2, p => { dark = p; }); kam.head = -.22; kam.eyes = 'blij';
        emote('hearts', 6);
        yield* until(() => cur.t > 44, 44);
        yield* tween(2, p => { dark = 1 - p; }); kam.head = 0; kam.eyes = '';
      } },
      schuin: { run: function* () {
        const d = rnd() < .5 ? -1 : 1, v = view({ z: 1.14 }); let slide = 0;
        cur.itemOff = (it, layer) => ({ x: d * slide * (layer === 0 ? .6 : 1) });
        cur.cloudOff = () => ({ x: d * slide * .5 });
        kam.eyes = 'groot'; emote('!', 1.5);
        yield* tween(3, p => { v.rot = d * .12 * ez(p); });
        kam.face = -d; kam.pose = 'walk'; kam.rate = 7;
        yield* tween(34, p => { slide = 170 * ez(Math.min(1, p * 3)); kam.x = d * slide * .3 + Math.sin(p * 30) * 4; if (p > .3) kam.eyes = 'triest'; });
        kam.pose = ''; emote('!?', 2);
        yield* tween(5, p => { v.rot = d * .12 * (1 - ez(p)); slide = 170 * (1 - ez(p)); kam.x = d * slide * .3; });
        cur.post = null; cur.itemOff = null; cur.cloudOff = null; kam.x = 0; kam.eyes = ''; yield* wait(1);
      } },
      aardbeving: { run: function* () {
        const v = view({}); let I = 0;
        cur.itemOff = (it, layer) => I ? { y: (rnd() - .5) * 5 * I, r: layer ? (rnd() - .5) * .07 * I : 0 } : null;
        const dust = particles('front', { until: cur.t + 12, emit: (ps) => { if (rnd() < I * .6) ps.push(P({ x: rnd() * W, y: FEET + (rnd() - .5) * 30, vy: -20 - rnd() * 30, vx: (rnd() - .5) * 30, life: 1.5 })); },
          draw: (g, p, a) => { g.fillStyle = `rgba(170,140,100,${.4 * (1 - a)})`; g.beginPath(); g.arc(p.x, p.y, 4 + a * 12, 0, 7); g.fill(); } });
        kam.eyes = 'groot'; emote('!', 2);
        yield* tween(13, p => { I = Math.sin(p * Math.PI) * (.6 + .4 * Math.sin(p * 30)); shake(v, 12 * I); if (rnd() < .01) emote('sweat', 2); kam.y = Math.abs(Math.sin(p * 60)) * 8 * I; });
        I = 0; cur.post = null; cur.itemOff = null; kam.y = 0; stop(dust); kam.eyes = ''; emote('dots', 2); yield* wait(2);
      } },
      tornado: { run: function* () {
        const d = rnd() < .5 ? -1 : 1; let tx = W / 2 - d * (W / 2 + 200);
        const near = (x) => Math.max(0, 1 - Math.abs(x - tx) / 180);
        cur.itemOff = (it, layer, sx, y, w) => { const n = near(sx + w / 2); return n ? { y: -70 * n * (layer === 0 ? .3 : 1), r: Math.sin(cur.t * 9 + sx) * .4 * n, x: (tx - (sx + w / 2)) * .25 * n } : null; };
        fx('front', 0, (g) => { for (let k = 0; k < 16; k++) { const y = FEET - k * 32, rx = 14 + k * k * .85, ox = Math.sin(cur.t * 5 + k * .55) * 12 * (k / 16);
            g.fillStyle = `rgba(${70 + k * 5},${72 + k * 5},${80 + k * 5},${.88 - k * .02})`; g.beginPath(); g.ellipse(tx + ox, y, rx, 9 + k * .6, 0, 0, 7); g.fill(); }
          g.fillStyle = 'rgba(90,70,50,.8)'; for (let k = 0; k < 14; k++) { const a = cur.t * 6 + k * 1.3, rr = 30 + (k * 23) % 120; g.fillRect(tx + Math.cos(a) * rr, FEET - 40 - (k * 37) % 360 + Math.sin(a) * 8, 5, 4); } });
        kam.eyes = 'groot'; emote('!', 2);
        yield* tween(24, p => { tx = lerp(W / 2 - d * (W / 2 + 200), W / 2 + d * (W / 2 + 200), p);
          const n = near(kx()); kam.y = 60 * n; kam.r = (tx > kx() ? 1 : -1) * .25 * n; kam.sx = 1 + .1 * n; kam.face = tx > kx() ? -1 : 1; if (n > .5 && rnd() < .02) emote('sweat', 2); });
        cur.itemOff = null; kam.y = 0; kam.r = 0; kam.sx = 1; kam.eyes = ''; emote('!?', 2); yield* wait(2);
      } },
      vloedgolf: { run: function* () {
        const d = rnd() < .5 ? -1 : 1; let fx_ = W / 2 - d * (W / 2 + 160), level = 0;
        const wave = fx('front', 0, (g) => {
          const top = FEET - 120 * level, x0 = d > 0 ? -10 : fx_, x1 = d > 0 ? fx_ : W + 10;
          g.fillStyle = 'rgba(40,120,210,.72)'; g.fillRect(Math.min(x0, x1), top, Math.abs(x1 - x0), H - top);
          g.fillStyle = 'rgba(150,215,255,.8)'; for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x += 16) g.fillRect(x, top - 4 + Math.sin(x * .05 + cur.t * 4) * 4, 10, 5);
          if (fx_ > -150 && fx_ < W + 150) { g.fillStyle = 'rgba(40,120,210,.85)'; g.beginPath(); g.arc(fx_, top - 40, 70, 0, 7); g.fill();
            g.fillStyle = '#fff'; for (let k = 0; k < 10; k++) g.fillRect(fx_ + d * 20 + Math.cos(k * .7 + cur.t * 6) * 60, top - 90 + Math.sin(k * .9) * 20, 8, 8); } });
        cur.itemOff = (it, layer, sx, y, w) => { const wet = d > 0 ? sx + w / 2 < fx_ : sx + w / 2 > fx_; return wet && level > .3 && layer > 0 ? { y: Math.sin(cur.t * 3 + sx) * 6 * level, r: Math.sin(cur.t * 2 + sx) * .05 } : null; };
        emote('!', 1.5); kam.face = -d;
        yield* tween(10, p => { fx_ = lerp(W / 2 - d * (W / 2 + 160), W / 2 + d * (W / 2 + 200), p); level = Math.min(1, p * 2.5);
          const wet = d > 0 ? kx() < fx_ : kx() > fx_; if (wet) { kam.eyes = 'groot'; kam.y = lerp(kam.y, 95 + Math.sin(cur.t * 3) * 8, .1); kam.x += d * 25 * st.dt; kam.r = Math.sin(cur.t * 2) * .1; } });
        emote('sweat', 3);
        yield* tween(6, p => { level = 1 - p; kam.y = (95 + Math.sin(cur.t * 3) * 8) * (1 - ez(p)); kam.r *= .95; });
        stop(wave); cur.itemOff = null; kam.y = 0; kam.r = 0; kam.eyes = '';
        yield* walkTo(0, 55); emote('dots', 2); yield* wait(2);
      } },
      'muis-pesten': { run: function* () {
        const c = { x: W + 30, y: 160 + rnd() * 120, s: SP.cursor };
        fx('screen', 0, (g) => sprC(g, c.s, c.x + 18, c.y + 25, 3));
        const moveTo = function* (tx, ty, secs) { const x0 = c.x, y0 = c.y; yield* tween(secs, p => { c.x = lerp(x0, tx, ez(p)); c.y = lerp(y0, ty, ez(p)); }); };
        let h = kp(200, 120); yield* moveTo(h.x + 50, h.y - 60, 2.2);
        for (let k = 0; k < 3; k++) { h = kp(200, 140); yield* moveTo(h.x, h.y, .2); kam.eyes = 'groot'; kam.x += (rnd() - .5) * 8; emote('!', .7); yield* moveTo(h.x + 30, h.y - 30, .3); yield* wait(.5); }
        kam.eyes = 'vies';
        yield* tween(4, p => { const hh = kp(200, 200), a = p * Math.PI * 4; c.x = hh.x + Math.cos(a) * 90; c.y = hh.y + Math.sin(a) * 60; kam.face = c.x > kx() ? 1 : -1; });
        const n = kp(10, 340); yield* moveTo(n.x, n.y, .5); emote('angry', 2); kam.eyes = 'boos'; yield* wait(1.2);
        yield* tween(.25, p => { kam.head = .2 * Math.sin(p * Math.PI); kam.x += kface() * 60 * st.dt; });
        emote('burst', .8);
        yield* moveTo(c.x + (kface() > 0 ? 1 : -1) * 900, c.y - 300, .8);
        kam.eyes = 'blij'; yield* wait(2); kam.eyes = ''; if (kam.x) yield* walkTo(0, 50);
      } },
      'muis-slepen': { run: function* () {
        const c = { x: -30, y: 140, s: SP.cursor };
        fx('screen', 0, (g) => sprC(g, c.s, c.x + 18, c.y + 25, 3));
        const moveTo = function* (tx, ty, secs) { const x0 = c.x, y0 = c.y; yield* tween(secs, p => { c.x = lerp(x0, tx, ez(p)); c.y = lerp(y0, ty, ez(p)); }); };
        let b = kp(420, 520); yield* moveTo(b.x, b.y, 2.4); c.s = SP.hand; yield* wait(.6);
        kam.eyes = 'groot'; emote('!', 1.5); yield* wait(.3);
        const tx = (rnd() < .5 ? -1 : 1) * (180 + rnd() * 120), x0 = kam.x;
        yield* tween(.5, p => { kam.y = 50 * ez(p); b = kp(420, 520); c.x = b.x; c.y = b.y; });
        yield* tween(3, p => { kam.x = lerp(x0, tx, ez(p)); kam.r = Math.sin(p * 12) * .12; b = kp(420, 520); c.x = b.x; c.y = b.y; });
        c.s = SP.cursor; kam.r = 0;
        yield* tween(.3, p => { kam.y = 50 * (1 - p * p); }); kam.y = 0; kam.sq = .85; yield* wait(.15); kam.sq = 1;
        kam.eyes = 'spiraal'; emote('stars', 3);
        yield* moveTo(W + 60, -40, 1.6); yield* wait(1.2); kam.eyes = 'boos'; emote('angry', 1.5); yield* wait(1.5); kam.eyes = '';
        yield* walkTo(0, 55);
      } },
      'echte-muis': { run: function* () {
        const side = rnd() < .5 ? -1 : 1, m = { x: W / 2 + side * (W / 2 + 40), y: FEET - 10, f: -side };
        fx('front', 0, (g) => { sprC(g, SP.mouse, m.x, m.y, 3, m.f < 0); g.strokeStyle = '#ff9aae'; g.lineWidth = 2; g.beginPath(); g.moveTo(m.x - m.f * 16, m.y + 4); g.quadraticCurveTo(m.x - m.f * 30, m.y - 6 + Math.sin(cur.t * 20) * 4, m.x - m.f * 40, m.y + 2); g.stroke(); });
        const runTo = function* (x, y, secs) { const x0 = m.x, y0 = m.y; m.f = x > x0 ? 1 : -1; yield* tween(secs, p => { m.x = lerp(x0, x, p); m.y = lerp(y0, y, p) - Math.abs(Math.sin(p * 20)) * 3; }); };
        yield* runTo(kx() + side * 200, FEET - 10, 1.4); kam.face = side; kam.eyes = 'groot'; emote('!', 1.5); yield* wait(1);
        yield* runTo(kx() - side * 160, FEET - 10, .9); kam.face = -side; yield* wait(.4);
        // up his back, over his head, and down
        const bk = kp(720, 560), hd = kp(250, 0); yield* runTo(bk.x, bk.y - 10, .5); yield* runTo(hd.x, hd.y - 10, .6);
        emote('!?', 1.5); yield* runTo(kx() + kface() * 120, FEET - 10, .5);
        for (let k = 0; k < 3; k++) { kam.face = m.x > kx() ? 1 : -1; const x0 = kam.x, tx = m.x - W / 2;
          yield* tween(.45, p => { kam.y = Math.sin(p * Math.PI) * 50; kam.x = lerp(x0, tx, p * .8); }); kam.y = 0; kam.sq = .88;
          yield* runTo(clamp(m.x + (rnd() < .5 ? -1 : 1) * 200, 60, W - 60), FEET - 10, .5); kam.sq = 1; }
        yield* runTo(m.x > W / 2 ? W + 60 : -60, FEET - 10, 1);
        kam.eyes = 'boos'; emote('angry', 1.5); yield* wait(1.8); kam.eyes = ''; yield* walkTo(0, 55);
      } },
      'lucht-valt': { run: function* () {
        const land = new Map(); let p = 0;
        const target = (key, y, h) => { if (!land.has(key)) land.set(key, FEET - 6 - rnd() * 30 - h); return land.get(key) - y; };
        const bounce = (q) => q < .7 ? (q / .7) * (q / .7) : 1 - Math.sin((q - .7) / .3 * Math.PI) * .08;
        cur.itemOff = (it, layer, sx, y, w, h) => layer === 0 ? { y: target(it, y, h) * bounce(p), r: (land.has(it) ? .1 : 0) * p } : null;
        cur.cloudOff = (cl, x, y, w, h) => ({ y: target(cl, y, h * .7) * bounce(p) });
        kam.head = -.2; emote('?', 1.5); yield* wait(1);
        yield* tween(1.4, q => { p = q; }); p = 1; kam.head = 0; kam.eyes = 'groot'; emote('!?', 2);
        const v = view({}); yield* tween(.6, q => shake(v, 8 * (1 - q))); cur.post = null;
        yield* wait(1); kam.eyes = '';
        const fallen = hitsOf(0).map(hh => hh.x + hh.w / 2 - W / 2).filter(x => Math.abs(x) < W / 2 - 100);
        for (let k = 0; k < Math.min(3, fallen.length); k++) { yield* walkTo(clamp(fallen[k] - 90, -W / 2 + 90, W / 2 - 90), 55); kam.face = fallen[k] > kam.x ? 1 : -1; kam.head = .12; emote('?', 2); yield* wait(2.5); kam.head = 0; }
        yield* until(() => cur.t > 40, 40);
        kam.head = -.2; yield* tween(3, q => { p = 1 - ez(q); }); p = 0;
        cur.itemOff = null; cur.cloudOff = null; kam.head = 0; emote('dots', 1.5);
        if (kam.x) yield* walkTo(0, 55);
      } },
    };

    /* ---------- cinema: the long films (films_*.js) ----------
       A film is a generator like any event, but it may run up to 12 minutes and it gets a film set: letterbox bars,
       a colour grade, a camera (the lens), darkness with lights, title cards, weather and its own decors.
       Films live in their own files and register in window.KamielFilms[id] = { run: function* (K) { ... }, can: (K) => true };
       K (below) holds every building block they may use. */
    const FILM_MAX = 720;
    // colour grades: a list of [blend mode, colour, strength], laid over the whole picture
    const GRADES = {
      noir: [['saturation', '#808080', 1], ['multiply', '#b4b4b4', .45], ['overlay', '#000000', .2]],
      horror: [['saturation', '#808080', .75], ['multiply', '#6f9a9a', .55], ['overlay', '#0a2030', .35]],
      sepia: [['saturation', '#808080', .9], ['color', '#a5784a', .45]],
      warm: [['overlay', '#ff9a40', .28], ['multiply', '#fff0d8', .4]],
      koud: [['overlay', '#3a6aff', .3], ['multiply', '#cfe0ff', .35]],
      apocalyps: [['saturation', '#808080', .55], ['multiply', '#d8925a', .55], ['overlay', '#ff7a20', .22]],
      magie: [['overlay', '#8a4cff', .32], ['screen', '#2a1040', .25]],
      rood: [['multiply', '#ff5050', .5], ['overlay', '#600010', .3]],
      neon: [['overlay', '#ff2fd0', .2], ['overlay', '#20e0ff', .18]],
      nacht: [['multiply', '#4a5aa0', .65], ['saturation', '#808080', .4]],
      groen: [['saturation', '#808080', .9], ['multiply', '#60ff80', .5]],
      ruimte: [['multiply', '#9ab0ff', .3], ['overlay', '#101040', .25]],
      goud: [['overlay', '#ffc040', .3], ['screen', '#301800', .2]],
    };
    function cineNew() {
      return { v: { bars: 0, vig: 0, grain: 0, black: 0, dark: 0, flash: 0, ab: 0 }, anim: {}, grades: {}, lens: { z: 1, cx: W / 2, cy: H / 2, rot: 0, shake: 0 }, lensAnim: null,
        lights: [], over: [], card: null, flashCol: '255,255,255', flashFade: 2 };
    }
    function cineTick(C, dt) {
      for (const k in C.anim) { const a = C.anim[k]; a.t += dt; const p = a.dur > 0 ? Math.min(1, a.t / a.dur) : 1; C.v[k] = a.from + (a.to - a.from) * ez(p); if (p >= 1) delete C.anim[k]; }
      for (const n in C.grades) { const gr = C.grades[n], step = dt / Math.max(.01, gr.dur); gr.a = gr.a < gr.to ? Math.min(gr.to, gr.a + step) : Math.max(gr.to, gr.a - step); if (gr.a <= 0 && gr.to <= 0) delete C.grades[n]; }
      if (C.v.flash > 0) C.v.flash = Math.max(0, C.v.flash - dt * C.flashFade);
      const la = C.lensAnim;
      if (la) { la.t += dt; const p = la.dur > 0 ? Math.min(1, la.t / la.dur) : 1, e = la.ease ? la.ease(p) : ez(p);
        for (const k in la.to) C.lens[k] = la.from[k] + (la.to[k] - la.from[k]) * e; if (p >= 1) C.lensAnim = null; }
      if (C.card) C.card.t += dt;
    }
    // where a point of the world ends up on the screen through the lens
    // the camera never looks past the edge of the picture: the centre stays far enough from the sides for the zoom
    const lensC = (L) => { const z = Math.max(1, L.z), hw = W / 2 / z, hh = H / 2 / z; return { x: clamp(L.cx, hw, W - hw), y: clamp(L.cy, hh, H - hh) }; };
    function lensPt(C, p) {
      const L = C.lens, lc = lensC(L), c = Math.cos(L.rot), s = Math.sin(L.rot), x = (p.x - lc.x) * L.z, y = (p.y - lc.y) * L.z;
      return { x: W / 2 + x * c - y * s + (L.sx || 0), y: H / 2 + x * s + y * c + (L.sy || 0) };
    }
    const darkCv = document.createElement('canvas'); darkCv.width = W; darkCv.height = H;
    const grainCv = document.createElement('canvas'); grainCv.width = 192; grainCv.height = 120;
    let grainN = 0;
    function cineDraw(g, cv, C, pg) {
      const L = C.lens, v = C.v;
      L.sx = L.shake > 0 ? (rnd() - .5) * 2 * L.shake : 0; L.sy = L.shake > 0 ? (rnd() - .5) * 2 * L.shake : 0;
      if (!cur.post && (L.z !== 1 || L.cx !== W / 2 || L.cy !== H / 2 || L.rot || L.shake > 0)) {   // the camera moves: draw the picture again through the lens
        pg.clearRect(0, 0, W, H); pg.drawImage(cv, 0, 0);
        g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
        const lc = lensC(L); g.translate(W / 2 + L.sx, H / 2 + L.sy); g.rotate(L.rot); g.scale(L.z, L.z); g.translate(-lc.x, -lc.y);
        g.drawImage(pc, 0, 0); g.restore();
      }
      if (v.ab > 0) {   // chromatic aberration: the red and blue drift apart
        pg.clearRect(0, 0, W, H); pg.drawImage(cv, 0, 0);
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .18 * v.ab; g.drawImage(pc, 5 * v.ab, 0); g.drawImage(pc, -5 * v.ab, 0); g.restore();
      }
      if (v.dark > 0) {   // darkness, with holes of light
        const d = darkCv.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H);
        d.fillStyle = `rgba(2,2,10,${Math.min(1, v.dark)})`; d.fillRect(0, 0, W, H);
        d.globalCompositeOperation = 'destination-out';
        for (const l of C.lights) {
          if (l.off) continue; let p; try { p = l.at(); } catch (e) { continue; } if (!p) continue;
          const q = lensPt(C, p), r = (l.r || 120) * L.z * (l.flicker ? 1 + (rnd() - .5) * l.flicker : 1), gr = d.createRadialGradient(q.x, q.y, r * (l.hard || .35), q.x, q.y, r);
          gr.addColorStop(0, `rgba(0,0,0,${l.a === undefined ? 1 : l.a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = gr; d.beginPath(); d.arc(q.x, q.y, r, 0, 7); d.fill();
        }
        g.drawImage(darkCv, 0, 0);
        for (const l of C.lights) { if (l.off || !l.col) continue; const p = l.at(); if (!p) continue; const q = lensPt(C, p), r = (l.r || 120) * L.z;   // a coloured glow
          const gr = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); gr.addColorStop(0, `rgba(${l.col},.22)`); gr.addColorStop(1, `rgba(${l.col},0)`);
          g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(q.x - r, q.y - r, r * 2, r * 2); g.restore(); }
      }
      for (const n in C.grades) {
        const gr = C.grades[n]; if (gr.a <= 0) continue;
        g.save(); for (const [op, col, k] of GRADES[n] || []) { g.globalCompositeOperation = op; g.globalAlpha = k * gr.a; g.fillStyle = col; g.fillRect(0, 0, W, H); } g.restore();
      }
      for (const o of C.over.slice()) { g.save(); try { o.draw(g, cur.t - o.born, (p) => lensPt(C, p)); } catch (e) { console.error(e); C.over.splice(C.over.indexOf(o), 1); } g.restore(); }
      if (v.vig > 0) { const gr = g.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .62); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${.85 * v.vig})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
      if (v.grain > 0) {
        if (grainN++ % 2 === 0) { const c = grainCv.getContext('2d'), im = c.createImageData(192, 120), a = im.data; for (let i = 0; i < a.length; i += 4) { const k = rnd() * 255; a[i] = a[i + 1] = a[i + 2] = k; a[i + 3] = 255; } c.putImageData(im, 0, 0); }
        g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .35 * v.grain; g.imageSmoothingEnabled = false; g.drawImage(grainCv, 0, 0, W, H);
        if (rnd() < .04 * v.grain) { g.globalCompositeOperation = 'source-over'; g.globalAlpha = .5; g.fillStyle = '#ddd'; g.fillRect(rnd() * W, 0, 1.5, H); }   // a scratch on the film
        g.restore();
      }
      if (v.flash > 0) { g.fillStyle = `rgba(${C.flashCol},${Math.min(1, v.flash)})`; g.fillRect(0, 0, W, H); }
      if (v.black > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, v.black)})`; g.fillRect(0, 0, W, H); }
      if (C.card && C.card.a > 0) drawCard(g, C.card);
      // thin bars: a touch of cinema, without cutting the scene off
      if (v.bars > 0) { const bh = Math.round(H * .045 * v.bars); g.fillStyle = '#000'; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh); }
    }
    // a title card, like an old film: the title big, a line under it
    function drawCard(g, c) {
      g.save(); g.globalAlpha = c.a; g.textAlign = 'center'; g.textBaseline = 'middle';
      const y = H / 2 - (c.sub ? 18 : 0), jit = (rnd() - .5) * 1.2;
      g.font = (c.size || 58) + "px 'Titan One', VT323, sans-serif";
      g.fillStyle = 'rgba(255,40,80,.55)'; g.fillText(c.title, W / 2 - 2 + jit, y);
      g.fillStyle = 'rgba(40,220,255,.55)'; g.fillText(c.title, W / 2 + 2 + jit, y);
      g.fillStyle = c.col || '#f4ead6'; g.fillText(c.title, W / 2 + jit, y);
      if (c.sub) { g.font = '30px VT323, monospace'; g.fillStyle = '#c9bea4'; g.fillText(c.sub.split('').join(' '), W / 2, y + 56); }
      if (c.line !== false) { g.fillStyle = 'rgba(244,234,214,.5)'; const lw = Math.min(380, 40 + c.t * 260); g.fillRect(W / 2 - lw / 2, y + (c.sub ? 32 : 42), lw, 2); }
      g.restore();
    }

    // the building blocks a film gets
    function filmKit() {
      const C = () => cur.cine;
      const setv = (k, to, secs) => { const c = C(); if (!secs) { c.v[k] = to; delete c.anim[k]; return; } c.anim[k] = { from: c.v[k], to, t: 0, dur: secs }; };
      function* setvW(k, to, secs) { setv(k, to, secs); yield* wait(secs || 0); }
      const grade = (name, strength, secs) => { const c = C(); secs = secs === undefined ? 2 : secs;
        for (const n in c.grades) if (n !== name) { c.grades[n].to = 0; c.grades[n].dur = secs; }
        if (name) { const gr = c.grades[name] || (c.grades[name] = { a: 0 }); gr.to = strength === undefined ? 1 : strength; gr.dur = secs; } };
      const lens = (to, secs, ease) => { const c = C(); const from = {}; for (const k in to) from[k] = c.lens[k]; c.lensAnim = { from, to, t: 0, dur: secs || 0, ease }; if (!secs) Object.assign(c.lens, to); };
      function* lensW(to, secs, ease) { lens(to, secs, ease); yield* wait(secs || 0); }
      // aim the camera at a point (x, y on the screen) with zoom z
      const aim = (x, y, z, secs) => lens({ cx: x, cy: y, z: z || C().lens.z }, secs);
      const lensReset = (secs) => lens({ z: 1, cx: W / 2, cy: H / 2, rot: 0, shake: 0 }, secs);
      const light = (at, r, o) => { const l = Object.assign({ at, r }, o || {}); C().lights.push(l); return l; };
      const unlight = (l) => { const c = C(); const k = c.lights.indexOf(l); if (k >= 0) c.lights.splice(k, 1); };
      const over = (draw) => { const o = { draw, born: cur.t }; C().over.push(o); return o; };
      const unover = (o) => { const c = C(); const k = c.over.indexOf(o); if (k >= 0) c.over.splice(k, 1); };
      const flash = (strength, col, fade) => { const c = C(); c.v.flash = strength === undefined ? 1 : strength; c.flashCol = col || '255,255,255'; c.flashFade = fade || 2; };
      function* card(title, sub, secs, o) {
        const c = C(); yield* setvW('black', 1, .9);
        c.card = Object.assign({ title, sub, a: 0, t: 0 }, o || {});
        yield* tween(1.1, p => { c.card.a = p; }); yield* wait(secs === undefined ? 3.5 : secs);
        yield* tween(.9, p => { c.card.a = 1 - p; }); c.card = null;
      }
      // the opening: bars in, the title on black, then the picture fades in with the film's look
      function* opening(title, sub, look) {
        setv('bars', 1, 1.6); setv('vig', .45, 2); setv('grain', .3, 2); yield* wait(1.2);
        yield* card(title, sub, 3.6);
        if (look) grade(look, 1, .01);
        yield* setvW('black', 0, 2.2);
      }
      function* ending(title) {
        yield* setvW('black', 1, 2.2);
        yield* card(title || 'EINDE', null, 2.6, { size: 46 });
        const c = C(); grade(null, 0, .01); c.lights.length = 0; c.over.length = 0; setv('dark', 0); lensReset(0); unstage(); c.v.ab = 0;
        // behind the black: everyone goes home, the effects stop, Kamiel is himself again
        cur.actors.forEach(a => { a.alpha = 0; }); cur.fx.length = 0; cur.itemOff = null; cur.cloudOff = null; stageFx = null;
        const f = kam.face || -1; A.kamReset(); kam.face = f;
        yield* wait(.4); setv('bars', 0, 1.6); setv('vig', 0, 1.6); setv('grain', 0, 1.6); yield* setvW('black', 0, 1.8);
      }
      function* fadeOut(secs) { yield* setvW('black', 1, secs || 1.2); }
      function* fadeIn(secs) { yield* setvW('black', 0, secs || 1.2); }
      // a hard cut: a moment of black while things change
      function* cut(change, secs) { setv('black', 1); if (change) change(); yield* wait(secs || .35); setv('black', 0); }
      // a whole new decor: the world goes away and draw(g) paints the background (sky and ground) behind the actors
      let stageFx = null;
      const stage = (draw) => { unstage(); cur.hide = true; stageFx = fx('sky', 0, draw); return stageFx; };
      const unstage = () => { if (stageFx) { stop(stageFx); stageFx = null; } cur.hide = false; };
      // weather: rain, ash, embers, snow, dust, sparks, confetti, leaves
      function weather(kind, amount) {
        amount = amount === undefined ? 1 : amount;
        const emit = {
          rain: (ps) => { for (let k = 0; k < 6 * amount; k++) ps.push(P({ x: rnd() * (W + 200) - 100, y: -20, vx: -120, vy: 900 + rnd() * 300, life: .9, kind })); },
          ash: (ps) => { if (rnd() < .8 * amount) ps.push(P({ x: rnd() * W, y: -10, vx: 20 + rnd() * 30, vy: 30 + rnd() * 30, life: 14, sz: 2 + rnd() * 3, ph: rnd() * 6, kind })); },
          embers: (ps) => { if (rnd() < .5 * amount) ps.push(P({ x: rnd() * W, y: H + 10, vx: (rnd() - .5) * 30, vy: -40 - rnd() * 60, life: 9, sz: 2 + rnd() * 2, ph: rnd() * 6, kind })); },
          snow: (ps) => { if (rnd() < 1.2 * amount) ps.push(P({ x: rnd() * W, y: -10, vx: (rnd() - .5) * 20, vy: 40 + rnd() * 40, life: 16, sz: 2 + rnd() * 3, ph: rnd() * 6, kind })); },
          dust: (ps) => { if (rnd() < .6 * amount) ps.push(P({ x: -20, y: 100 + rnd() * (H - 120), vx: 80 + rnd() * 120, vy: (rnd() - .5) * 10, life: 12, sz: 1 + rnd() * 2, ph: rnd() * 6, kind })); },
          sparks: (ps) => { if (rnd() < .7 * amount) ps.push(P({ x: rnd() * W, y: rnd() * H * .8, vx: 0, vy: -10, life: 1.5 + rnd(), sz: 2 + rnd() * 2, ph: rnd() * 6, kind })); },
          confetti: (ps) => { if (rnd() < 2 * amount) ps.push(P({ x: rnd() * W, y: -10, vx: (rnd() - .5) * 60, vy: 80 + rnd() * 60, life: 9, sz: 3 + rnd() * 3, ph: rnd() * 6, col: pick(['#ff3d8b', '#3db8ff', '#ffd23f', '#7ee0a0', '#b98cff']), kind })); },
          leaves: (ps) => { if (rnd() < .3 * amount) ps.push(P({ x: W + 10, y: rnd() * H * .7, vx: -60 - rnd() * 80, vy: 20 + rnd() * 20, life: 18, sz: 4, ph: rnd() * 6, col: pick(['#d98a2b', '#b8561a', '#e0b030']), kind })); },
        }[kind];
        return particles('screen', { emit, draw: (g, p, k) => {
          const wob = Math.sin(cur.t * 2 + (p.ph || 0));
          if (p.kind === 'rain') { g.strokeStyle = 'rgba(190,210,255,.45)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - 3, p.y + 16); g.stroke(); }
          else if (p.kind === 'ash') { g.fillStyle = `rgba(200,195,190,${.7 * Math.min(1, (1 - k) * 4)})`; g.fillRect(p.x + wob * 8, p.y, p.sz, p.sz); }
          else if (p.kind === 'embers') { g.fillStyle = `rgba(255,${120 + Math.floor(80 * wob)},40,${.9 * (1 - k)})`; g.fillRect(p.x + wob * 10, p.y, p.sz, p.sz); }
          else if (p.kind === 'snow') { g.fillStyle = `rgba(255,255,255,${.85 * Math.min(1, (1 - k) * 4)})`; g.fillRect(p.x + wob * 10, p.y, p.sz, p.sz); }
          else if (p.kind === 'dust') { g.fillStyle = `rgba(210,170,120,${.5 * (1 - k)})`; g.fillRect(p.x, p.y + wob * 6, p.sz * 3, p.sz); }
          else if (p.kind === 'sparks') { const a = Math.sin(k * Math.PI); g.fillStyle = `rgba(255,240,180,${a})`; g.fillRect(p.x - p.sz, p.y, p.sz * 3, 1.5); g.fillRect(p.x, p.y - p.sz, 1.5, p.sz * 3); }
          else if (p.kind === 'confetti' || p.kind === 'leaves') { g.save(); g.translate(p.x + wob * 12, p.y); g.rotate(cur.t * 3 + p.ph); g.fillStyle = p.col; g.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * (p.kind === 'leaves' ? .6 : .5) * (1 + Math.abs(wob))); g.restore(); }
        } });
      }
      // everyone walks on to the next scene together (they keep their places on the screen, the world slides by)
      function* journey(d, speed, walkers, o) {
        o = o || {}; walkers = (walkers || []).filter(a => a && a.alpha > 0);
        walkers.forEach(a => { a.face = d; hold(a, 'walk'); a.rate = a.pet ? 9 * Math.max(.7, speed / 70) : 6 * Math.max(.6, speed / 70); });
        yield* travel(d, speed, { pose: o.kamiel === false ? kam.pose : 'walk', face: o.kamiel === false ? kam.face : d, each: o.each });
        walkers.forEach(a => hold(a, null));
      }
      // the cast: the housemates that are switched on, and Heidi
      const castNames = (names) => (names || PETS).filter(p => !(cfg.off || []).includes(p));
      const heidi = (side, o) => actor(Object.assign({ cx: W / 2 + side * (W / 2 + 130), s: .86, set: 'heidi', face: -side, rate: 6 }, o || {}));
      // a llama that looks like Kamiel (a double, a twin, a memory)
      const llama = (o) => actor(Object.assign({ cx: W / 2, feet: FEET, s: 1, set: 'kamiel', face: -1, outfit: [] }, o || {}));
      return {
        W, H, FEET, kam, A, cfg, SP, PET, PETS, DOGS, CATS: CATS2, NAMES: { wifi: 'Wifi', snoet: 'Snoet', pippa: 'Pippa', pebbels: 'Pebbels', dobby: 'Dobby' },
        get t() { return cur ? cur.t : 0; }, get dt() { return st.dt; }, get lensNow() { return C().lens; },
        rnd, pick, lerp, clamp, ez, sprC, spr,
        wait, tween, until, par, walkTo, actorTo, travel, hop, shiver, approach, backOff, withOutfit, shake,
        actor, pet, petTo, petJump, petLeave: function* (a, side, speed) { yield* petTo(a, W / 2 + side * (W / 2 + 90), speed || PET[a.pet].run); a.alpha = 0; },
        hold, emote, fx, stop, particles, P, ballFx,
        kx, kface, kp, kfeet, groundHits, photoHits, skyThings, hitsOf,
        setItemOff: (f) => { cur.itemOff = f; }, setCloudOff: (f) => { cur.cloudOff = f; },
        toScreen: (wx) => W / 2 + wrapD(wx - A.cam()), toWorld: (sx) => A.cam() + sx - W / 2,   // world coordinates: things that stay behind when the camera moves on
        get actors() { return cur.actors; },
        // cinema
        setv, setvW, grade, lens, lensW, aim, lensReset, lensPt: (p) => lensPt(C(), p), light, unlight, over, unover, flash,
        card, opening, ending, fadeOut, fadeIn, cut, stage, unstage, weather, journey, castNames, heidi, llama,
      };
    }
    // the films register themselves in window.KamielFilms (films_*.js); they become events with film: true
    let KIT = null;
    const FILMS = window.KamielFilms || {};
    for (const id in FILMS) {
      const F = FILMS[id];
      DEF[id] = { film: true, long: true, can: () => { try { return !F.can || F.can(KIT || (KIT = filmKit())); } catch (e) { return false; } },
        run: function* () { if (!KIT) KIT = filmKit(); yield* F.run(KIT); } };
    }

    /* ---------- the engine ---------- */
    const offList = () => (cfg.off || []);
    const can = (id) => { const d = DEF[id]; try { return !!d && (!d.can || d.can()); } catch (e) { return false; } };
    function choose(cat, forced) {
      const fk = A.festival ? (A.festival() || {}).kind : null;
      const pool = LIST.filter(e => (cat ? e.cat === cat : e.cat !== 'intern' && e.cat !== 'muziek' && e.cat !== 'film') && (e.cat !== 'feest' || (DEF[e.id] && (DEF[e.id].fest || []).includes(fk))) && (forced || !offList().includes(e.id)) && can(e.id));
      return pool.length ? pick(pool).id : null;
    }
    function start(id) {
      const def = DEF[id]; if (!def) return false;
      const face = A.dir();
      A.kamReset(); kam.face = face;
      cur = { id, t: 0, fx: [], actors: [], post: null, itemOff: null, cloudOff: null, hide: false, cleanup: [], cine: def.film ? cineNew() : null };
      cur.gen = def.run();
      const e = LIST.find(x => x.id === id); if (A.onStart && e) A.onStart(id, e.name, e.cat);
      return true;
    }
    function finish() {
      const c = cur; cur = null;
      try { if (c.gen && c.gen.return) c.gen.return(); } catch (e) { }
      c.cleanup.forEach(f => { try { f(); } catch (e) { } });
      const center = A.center(0);   // always end up in a place, never between two
      if (Math.abs(A.cam() - center) > 1) { A.setCam(center); A.arrive(); }
      const f = kam.face; A.kamReset(); if (f) A.setDir(f);
    }
    /* ---------- a birthday: the birthday pet walks along with Kamiel all day ---------- */
    let jarig = null, buddyDay = '';
    function buddyTick(dt) {
      const d = A.now ? A.now() : new Date(), key = ymd(d);
      if (key !== buddyDay) {
        buddyDay = key; const n = bdayPets(d, cfg)[0];
        jarig = n ? { pet: n, s: PET[n].s, cx: kx() + 140, feet: FEET - 8, face: -1, pose: 'sit', wt: 0, rate: 9, r: 0, sq: 1, sx: 1, lift: 0, alpha: 0, eyes: '', side: 1, idle: 0, bday: true } : null;
        if (n) { for (const r of residents) if (r.pet === n && !r.busy) r.gone = true;
          const born = +String((cfg.pet_birthdays || {})[n]).slice(0, 4), age = d.getFullYear() - born;
          lg(NAMES[n] + ' is jarig' + (age > 0 && age < 40 ? ' en wordt ' + age : '') + '! Vandaag wandelt ' + NAMES[n] + ' de hele dag met Kamiel mee, met een feesthoedje op.'); }
      }
      const b = jarig; if (!b) return;
      const want = !filming() && !kam.hide && Math.abs(kfeet() - FEET) < 40 && !(cur && cur.actors.some(a => a.pet === b.pet));
      b.alpha = clamp(b.alpha + (want ? 1 : -1) * dt * 2.5, 0, 1);
      if (b.alpha === 0) { b.cx = kx() + b.side * 140; return; }
      b.feet = FEET - 8; b.s = PET[b.pet].s * depthS(b.feet);
      const walkingK = A.walking() && !cur, dir = A.dir();
      let tx = walkingK ? kx() - dir * 150 : kx() + b.side * 140;
      if (walkingK) b.side = -dir;
      else if ((b.idle += dt) > 25 + rnd() * 400) { b.idle = 0; b.side = -b.side; }   // now and then it trots to Kamiel's other side
      const d0 = tx - b.cx, sp = PET[b.pet].run * (walkingK ? 1.4 : .8);
      if (walkingK) { b.pose = 'walk'; b.face = dir; b.rate = 13; b.wt += b.rate * dt; b.cx += clamp(d0, -sp * dt, sp * dt); }
      else if (Math.abs(d0) > 4) { b.pose = 'walk'; b.face = d0 > 0 ? 1 : -1; b.rate = 10; b.wt += b.rate * dt; b.cx += Math.sign(d0) * Math.min(Math.abs(d0), sp * dt); }
      else { b.pose = b.pet === 'dobby' ? 'up' : 'sit'; b.face = kx() > b.cx ? 1 : -1;
        if (!cur && rnd() < dt / 40) emote(pick(['heart', 'hearts', 'sparks']), 1.6, b); }
    }
    const SPEED = A.params && +A.params.get('snel') > 0 ? +A.params.get('snel') : 1;   // ?snel=8 plays the events (and films) eight times faster, for testing
    const filming = () => !!(cur && cur.cine);
    const painting = () => !!(cur && cur.id === 'schilderij');   // a living painting: the housemates are in it, not lying around
    function tick(dt) {
      dt *= SPEED;
      st.dt = dt; clock += dt;
      try { buddyTick(dt); } catch (e) { console.error('jarig', e); jarig = null; }
      for (const a of residents.slice()) {
        a.cx = scrX(a.wx); a.s = PET[a.pet].s * depthS(a.feet); ballStep(a, dt);
        if (a.pose === 'walk') a.wt += a.rate * dt;
        if (!a.busy && a.brain && !filming()) { let done = false; try { done = a.brain.next().done; } catch (e) { console.error('huisdier', a.pet, e); done = true; } if (done) a.gone = true; }
        // when Kamiel walks on, those that are awake watch him go
        if (A.walking() && !a.busy && onScreen(a) && (a.pose === 'sit' || a.pose === 'up' || a.pose === 'stand')) a.face = a.cx < W / 2 ? 1 : -1;
      }
      for (let i = residents.length - 1; i >= 0; i--) if (residents[i].gone) residents.splice(i, 1);
      if (!cur) return;
      cur.t += dt;
      if (kam.pose === 'walk') kam.wt += kam.rate * dt;
      kam.eyeT += dt;
      for (const a of cur.actors) {
        if (a.pose === 'walk') a.wt += a.rate * dt; a.eyeT += dt;
        if (a.pose !== 'walk' && !a.lockPose) { a.blinkT -= dt; a.pose = a.blinkT < 0 ? 'blink' : 'stand'; if (a.blinkT < -.14) a.blinkT = 2 + rnd() * 4; }
      }
      let done = false;
      try { done = cur.gen.next().done; } catch (e) { console.error('event', cur.id, e); done = true; }
      if (!done && cur.cine) cineTick(cur.cine, dt);
      if (done || cur.t > (DEF[cur.id] && DEF[cur.id].max ? DEF[cur.id].max : DEF[cur.id] && DEF[cur.id].film ? FILM_MAX : DEF[cur.id] && DEF[cur.id].long ? 150 : 66)) finish();
    }
    function draw(layer, g) {
      if ((layer === 'back' || layer === 'front') && !filming() && !painting()) for (const a of residents) if (a.alpha > 0 && (a.feet > FEET + 2) === (layer === 'front') && a.cx > -90 && a.cx < W + 90) { A.drawPet(g, a); if (a.ball) drawBall(g, a); }
      if (layer === 'back' && jarig && jarig.alpha > 0 && !painting()) A.drawPet(g, jarig);
      for (const f of rfx.slice()) {
        if (f.layer !== layer) continue;
        const age = clock - f.born;
        if (f.dur && age > f.dur) { stop(f); continue; }
        g.save(); try { f.draw(g, age); } catch (e) { console.error(e); stop(f); } g.restore();
      }
      if (!cur) return;
      if (layer === 'back' || layer === 'front') for (const a of cur.actors) if ((a.layer || 'back') === layer && a.alpha > 0) { if (a.pet) A.drawPet(g, a); else A.drawLlama(g, a); }
      for (const f of cur.fx.slice()) {
        if (f.layer !== layer) continue;
        const age = cur.t - f.born;
        if (f.dur && age > f.dur) { stop(f); continue; }
        g.save(); try { f.draw(g, age); } catch (e) { console.error(e); stop(f); } g.restore();
      }
    }
    const pc = document.createElement('canvas'); pc.width = W; pc.height = H;
    function post(g, cv) {
      if (!cur || (!cur.post && !cur.cine)) return;
      const pg = pc.getContext('2d');
      if (cur.post) { pg.clearRect(0, 0, W, H); pg.drawImage(cv, 0, 0); cur.post(g, pc); }
      if (cur.cine) cineDraw(g, cv, cur.cine, pg);
    }
    function check(d) {
      if (cfg.on === false) return;
      const key = ymd(d), m = d.getHours() * 60 + d.getMinutes();
      if (key !== planDay) {
        const first = !planDay; plan = planFor(d, cfg, A.festival ? A.festival(d) : null, A.festBoost ? A.festBoost() : 3, A.fullMoon ? A.fullMoon(d) : false); planDay = key;
        if (first) plan.forEach(p => { if (p.at < m) p.done = true; });   // after a reload: what's past is past
      }
      for (const p of plan) if (!p.done && p.at <= m) { p.done = true; if (m - p.at <= 20) queue.push({ cat: p.cat, id: p.id }); }
    }
    function pump(msToWalk) {
      if (cur || A.walking() || !queue.length) return;
      const q = queue[0];
      if (q.forced) {
        queue.shift();
        const id = q.id && DEF[q.id] && can(q.id) ? q.id : choose(q.id && DEF[q.id] ? LIST.find(e => e.id === q.id).cat : null, true);
        if (id) start(id);
        return;
      }
      if (q.cat === 'dier' && q.id) { queue.shift(); if (!offList().includes(q.id) && msToWalk > 50000) start(q.id); else if (msToWalk <= 50000) queue.push(q); return; }
      if (!q.id) { q.id = choose(q.cat); if (!q.id) { queue.shift(); return; } }
      if (DEF[q.id].walk) { walkEvent = q.id; queue.shift(); return; }   // waits for the walk timer
      if (msToWalk > 70000) { queue.shift(); if (can(q.id)) start(q.id); else { const alt = choose(q.cat); if (alt && !DEF[alt].walk) start(alt); } }
      // otherwise: right after the next walk
    }
    function walkNow() {
      const id = walkEvent; walkEvent = null;
      return !!(id && can(id) && start(id));
    }
    // ?ev=lama on the tablet's address: try an event right away
    if (A.params && A.params.get('ev')) setTimeout(() => request(A.params.get('ev')), 2500);
    function request(id) { queue.unshift({ forced: true, id: id || '' }); }

    return {
      get active() { return !!cur; },
      check, pump, walkNow, tick, draw, post, request, arrived, placeNew, tapPet, throwBall,
      residents: () => residents.map(a => ({ pet: a.pet, pose: a.pose, x: Math.round(a.cx), busy: !!a.busy, ball: a.ball ? { x: scrX(a.ball.wx), y: a.feet - 7 - a.ball.h, moving: a.ball.moving, held: a.ball.held } : null })),
      // over a reload of the page: who lies where
      keepResidents: () => residents.filter(a => !a.gone).map(a => ({ pet: a.pet, wx: a.wx, feet: a.feet, face: a.face, pose: ['sleep', 'lie', 'sit', 'up'].includes(a.pose) ? a.pose : 'lie', place: a.place, until: a.until, home: a.home })),
      restoreResidents: (list) => { for (const r of list || []) if (PET[r.pet] && !isRes(r.pet)) makeResident(r.pet, r.wx, r.feet, { face: r.face, pose: r.pose, place: r.place, until: r.until, home: r.home }); },
      itemOff: (it, layer, sx, y, w, h) => cur && cur.itemOff ? cur.itemOff(it, layer, sx, y, w, h) : null,
      cloudOff: (cl, x, y, w, h) => cur && cur.cloudOff ? cur.cloudOff(cl, x, y, w, h) : null,
      hideWorld: () => !!(cur && cur.hide),
      // stop what's running now (except the listed ones), e.g. for the doorbell
      abort: (keep) => { if (cur && !(keep || []).includes(cur.id)) finish(); },
      // the front door: a gust of wind blows Heidi's crown off her head (only when she is here with it on)
      gust: () => {
        if (!cur) return;
        for (const a of cur.actors) {
          if (a.set !== 'heidi' || a.alpha <= 0 || !(a.outfit || []).includes('kroon')) continue;
          a.outfit = a.outfit.filter(o => o !== 'kroon');
          const p0 = A.llamaPoint(a, 330, 20), C = { x: p0.x, y: p0.y, vx: 260, vy: -220, r: 0 };
          cur.fx.push({ layer: 'front', born: cur.t, dur: 4, draw: (g) => {
            const dt = 1 / 60; C.x += C.vx * dt; C.y += C.vy * dt; C.vy += 260 * dt; C.r += 6 * dt;
            g.save(); g.translate(C.x, C.y); g.rotate(C.r); g.fillStyle = '#f5c518';
            g.fillRect(-14, -2, 28, 10); g.fillRect(-14, -10, 6, 8); g.fillRect(-3, -14, 6, 12); g.fillRect(8, -10, 6, 8);
            g.fillStyle = '#e8463a'; g.fillRect(-2, 2, 4, 4); g.restore(); } });
          try { emote('!?', 2, a); } catch (e) { }
        }
      },
      walkPending: () => !!walkEvent,
      current: () => cur && cur.id,
      time: () => cur ? cur.t : 0,
      // during a film the film makes its own night: the world's night tint goes down (and away in a film's own decor)
      filming: () => filming(),
      nightK: () => !cur || !cur.cine ? 1 : cur.hide ? 0 : .45,
      plan: () => plan,
    };
  }

  window.KamielEvents = { LIST, CATS, create, planFor, heidiDay };
})();
