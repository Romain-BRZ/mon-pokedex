/* global React, ReactDOM, AndroidDevice */

const ink = '#1a1a1a';
const inkSoft = '#5a5a5a';
const paper = '#fbfaf6';
const paperAlt = '#f3f1e8';
const accent = '#bfe3a3';
const accentInk = '#2d5a18';
const hand = "'Patrick Hand', cursive";
const sans = "'Architects Daughter', 'Patrick Hand', cursive";

// Sprite sheet: 1024×640, 16 cols × 10 rows, 64×64 cells, indices 1..151
const SHEET = 'uploads/firered-leafgreen.webp';
const COLS = 16, CELL = 64;

const NAMES = [
  'Bulbizarre','Herbizarre','Florizarre','Salamèche','Reptincel','Dracaufeu','Carapuce','Carabaffe','Tortank','Chenipan',
  'Chrysacier','Papilusion','Aspicot','Coconfort','Dardargnan','Roucool','Roucoups','Roucarnage','Rattata','Rattatac',
  'Piafabec','Rapasdepic','Abo','Arbok','Pikachu','Raichu','Sabelette','Sablaireau','Nidoran♀','Nidorina',
  'Nidoqueen','Nidoran♂','Nidorino','Nidoking','Mélofée','Mélodelfe','Goupix','Feunard','Rondoudou','Grodoudou',
  'Nosferapti','Nosferalto','Mystherbe','Ortide','Rafflésia','Paras','Parasect','Mimitoss','Aéromite','Taupiqueur',
  'Triopikeur','Miaouss','Persian','Psykokwak','Akwakwak','Férosinge','Colossinge','Caninos','Arcanin','Ptitard',
  'Têtarte','Tartard','Abra','Kadabra','Alakazam','Machoc','Machopeur','Mackogneur','Chétiflor','Boustiflor',
  'Empiflor','Tentacool','Tentacruel','Racaillou','Gravalanch','Grolem','Ponyta','Galopa','Ramoloss','Flagadoss',
  'Magnéti','Magnéton','Canarticho','Doduo','Dodrio','Otaria','Lamantine','Tadmorv','Grotadmorv','Kokiyas',
  'Crustabri','Fantominus','Spectrum','Ectoplasma','Onix','Soporifik','Hypnomade','Krabby','Krabboss','Voltorbe',
  'Électrode','Nœunœuf','Noadkoko','Osselait','Ossatueur','Kicklee','Tygnon','Excelangue','Smogo','Smogogo',
  'Rhinocorne','Rhinoféros','Leveinard','Saquedeneu','Kangourex','Hypotrempe','Hypocéan','Poissirène','Poissoroy','Stari',
  'Staross','M. Mime','Insécateur','Lippoutou','Élektek','Magmar','Scarabrute','Tauros','Magicarpe','Léviator',
  'Lokhlass','Métamorph','Évoli','Aquali','Voltali','Pyroli','Porygon','Amonita','Amonistar','Kabuto',
  'Kabutops','Ptéra','Ronflex','Artikodin','Électhor','Sulfura','Minidraco','Draco','Dracolosse','Mewtwo',
  'Mew',
];

function spriteStyle(n, size = 56) {
  const i = n - 1;
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const scale = size / CELL;
  return {
    width: size,
    height: size,
    backgroundImage: `url("${SHEET}")`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${COLS * CELL * scale}px ${10 * CELL * scale}px`,
    backgroundPosition: `${-col * CELL * scale}px ${-row * CELL * scale}px`,
    imageRendering: 'pixelated',
  };
}

function Scribble({ w = 80, color = ink }) {
  return (
    <svg width={w} height="6" style={{ display: 'block' }}>
      <path d={`M2 3 Q ${w*0.25} 1 ${w*0.5} 3 T ${w-2} 3`} stroke={color} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function ProgressRing({ value, total, size = 66 }) {
  const r = (size / 2) - 6;
  const c = 2 * Math.PI * r;
  const pct = value / total;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 2" opacity="0.35" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={accentInk} strokeWidth="3.5"
          strokeDasharray={`${c * pct} ${c}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', fontFamily: hand, lineHeight: 1,
      }}>
        <div style={{ fontSize: size * 0.28, fontWeight: 700, color: ink }}>{value}</div>
        <div style={{ fontSize: size * 0.16, color: inkSoft }}>/ {total}</div>
      </div>
    </div>
  );
}

function Chip({ active, children, small, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: small ? '2px 8px' : '4px 10px',
      border: `1.5px solid ${ink}`, borderRadius: 999,
      background: active ? ink : paper, color: active ? paper : ink,
      fontFamily: hand, fontSize: small ? 12 : 13,
      boxShadow: active ? 'none' : `1.5px 1.5px 0 ${ink}`,
      cursor: 'pointer',
    }}>{children}</button>
  );
}

function Tile({ n, owned, onTap, size = 50 }) {
  return (
    <button
      onClick={onTap}
      style={{
        position: 'relative',
        background: owned ? accent : paper,
        border: `1.5px solid ${ink}`,
        borderRadius: 8,
        padding: '4px 3px 3px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 1,
        boxShadow: owned ? 'none' : `2px 2px 0 ${ink}`,
        fontFamily: hand,
        cursor: 'pointer',
        textAlign: 'center',
        opacity: owned ? 1 : 0.92,
        filter: owned ? 'none' : 'grayscale(0.85) brightness(0.95)',
      }}
    >
      <div style={{
        position: 'absolute', top: 1, left: 4,
        fontSize: 8, color: inkSoft, lineHeight: 1, fontFamily: sans,
      }}>#{String(n).padStart(3, '0')}</div>
      {owned && (
        <div style={{
          position: 'absolute', top: 0, right: 3,
          fontSize: 13, lineHeight: 1, color: accentInk,
          transform: 'rotate(-12deg)', fontWeight: 700,
        }}>✓</div>
      )}
      <div style={{
        marginTop: 8, position: 'relative',
        width: size, height: size,
      }}>
        <div style={spriteStyle(n, size)} />
      </div>
      <div style={{
        fontSize: 10, lineHeight: 1.05, marginTop: 1,
        color: ink, fontFamily: hand,
        maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis',
        whiteSpace: 'nowrap', width: '100%',
      }}>{NAMES[n - 1]}</div>
    </button>
  );
}

function Note({ children, style }) {
  return (
    <div style={{ fontFamily: hand, fontSize: 11, color: inkSoft, fontStyle: 'italic', ...style }}>↳ {children}</div>
  );
}

const STORAGE_KEY = 'pokedex.owned.v1';

function loadOwned() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr.filter(n => Number.isInteger(n) && n >= 1 && n <= 151) : []);
  } catch (e) {
    return new Set();
  }
}

function saveOwned(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set].sort((a, b) => a - b)));
  } catch (e) { /* quota / private mode */ }
}

function App() {
  const [owned, setOwned] = React.useState(() => loadOwned());
  const [sort, setSort] = React.useState('num'); // num | az
  const [filter, setFilter] = React.useState('all'); // all | owned | missing
  const [q, setQ] = React.useState('');

  // persist on every change
  React.useEffect(() => { saveOwned(owned); }, [owned]);

  let ids = Array.from({ length: 151 }, (_, i) => i + 1);
  if (sort === 'az') ids = ids.slice().sort((a, b) => NAMES[a - 1].localeCompare(NAMES[b - 1]));
  if (filter === 'owned') ids = ids.filter(n => owned.has(n));
  if (filter === 'missing') ids = ids.filter(n => !owned.has(n));
  if (q.trim()) {
    const qq = q.trim().toLowerCase();
    ids = ids.filter(n => NAMES[n - 1].toLowerCase().includes(qq) || String(n).includes(qq));
  }

  const toggle = (n) => {
    const next = new Set(owned);
    if (next.has(n)) next.delete(n); else next.add(n);
    setOwned(next);
  };

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#e8e6df',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: hand, padding: 20, boxSizing: 'border-box',
    }}>
      <AndroidDevice width={412} height={892} title="">
        <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>

          {/* Header */}
          <div style={{ padding: '12px 14px 10px', borderBottom: `1.5px dashed ${ink}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: hand, fontSize: 24, fontWeight: 700, lineHeight: 1 }}>Mon Pokédex</div>
                <Scribble w={120} />
                <div style={{ fontFamily: hand, fontSize: 12, color: inkSoft, marginTop: 3 }}>
                  Gén. 1 · 151 créatures
                </div>
              </div>
              <ProgressRing value={owned.size} total={151} size={68} />
            </div>

            {/* Search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '5px 10px', marginTop: 10,
              border: `1.5px solid ${ink}`, borderRadius: 999,
              background: paper, boxShadow: `2px 2px 0 ${ink}`,
            }}>
              <span style={{ fontSize: 14 }}>🔍</span>
              <input value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="rechercher par nom ou n°…"
                style={{
                  border: 'none', outline: 'none', background: 'transparent',
                  flex: 1, fontFamily: hand, fontSize: 14, color: ink,
                }} />
              {q && (
                <button onClick={() => setQ('')} style={{
                  border: 'none', background: 'transparent', cursor: 'pointer',
                  fontFamily: hand, fontSize: 14, color: inkSoft,
                }}>✕</button>
              )}
            </div>

            {/* Filter chips */}
            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              <Chip small active={sort === 'num'} onClick={() => setSort('num')}>n° 001 → 151</Chip>
              <Chip small active={sort === 'az'} onClick={() => setSort('az')}>A → Z</Chip>
              <span style={{ width: 1, background: ink, opacity: 0.3, margin: '0 2px' }} />
              <Chip small active={filter === 'all'} onClick={() => setFilter('all')}>tous</Chip>
              <Chip small active={filter === 'owned'} onClick={() => setFilter('owned')}>✓ capturés ({owned.size})</Chip>
              <Chip small active={filter === 'missing'} onClick={() => setFilter('missing')}>○ manquants ({151 - owned.size})</Chip>
            </div>
          </div>

          {/* Grid (scrolls) */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '10px 10px 80px' }}>
            {ids.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, fontFamily: hand, color: inkSoft }}>
                aucune créature ne correspond à « {q} »
              </div>
            ) : (
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6,
              }}>
                {ids.map(n => (
                  <Tile key={n} n={n}
                    owned={owned.has(n)}
                    onTap={() => toggle(n)}
                    size={48}
                  />
                ))}
              </div>
            )}
            <Note style={{ marginTop: 12, textAlign: 'center' }}>
              touche une carte pour la marquer capturée
            </Note>
          </div>
        </div>
      </AndroidDevice>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
