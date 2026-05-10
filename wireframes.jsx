/* global React, AndroidDevice, DesignCanvas, DCSection, DCArtboard */

// ─────────────────────────────────────────────────────────────
// Wireframe primitives — sketchy b&w, handwritten labels
// ─────────────────────────────────────────────────────────────

const ink = '#1a1a1a';
const inkSoft = '#5a5a5a';
const paper = '#fbfaf6';
const paperAlt = '#f3f1e8';
const accent = '#bfe3a3';      // owned = pale green
const accentInk = '#2d5a18';
const cameraTint = '#fce28a';   // photo-taken accent

const hand = "'Patrick Hand', 'Caveat', 'Comic Sans MS', cursive";
const sans = "'Architects Daughter', 'Patrick Hand', cursive";

// rough hand-drawn box border via filter
function Sketch({ children, style, as = 'div', ...p }) {
  const Tag = as;
  return <Tag style={{ fontFamily: hand, color: ink, ...style }} {...p}>{children}</Tag>;
}

// 151 generated names (placeholders — generic monster numbers)
const NAMES = [
  'Sprout','Sproutus','Sproutex','Ember','Embron','Embrax','Aqua','Aquan','Aquax',
  'Wormi','Cocoon','Mothi','Stingr','Nestr','Beedl','Pidgi','Pidgo','Pidgex',
  'Ratti','Ratto','Beako','Beakon','Slithr','Slithex','Pikky','Raichi','Sandi',
  'Sandex','NidoF','NidoFr','NidoFx','NidoM','NidoMr','NidoMx','Cleff','Clefa',
  'Voxen','Voxix','Jiggy','Jiggx','Zubi','Zuban','Oddl','Gloo','Vilex','Parsi',
  'Parsx','Veno','Venox','Diggy','Diggx','Meowi','Meowx','Pucky','Puckn','Mighty',
  'Migh','Abby','Kada','Alaki','Macho','Mach2','Macho3','Bellr','Wiipi','Vict',
  'Tenta','Tentx','Geo','Grav','Goll','Pony','Rapy','Slowp','Slowx','Magno','Magnex',
  'Farfy','Doodu','Dodi','Sealr','Dewr','Grimi','Mukk','Shelr','Cloyx','Gass',
  'Hauni','Gengi','Onyxi','Drowi','Hypnz','Krabz','Kingl','Volti','Eltrd','Eggi',
  'Eggz','Cubn','Marow','Hitm1','Hitm2','Lickr','Koffr','Weezr','Rhyhr','Rhydr',
  'Chans','Tangi','Kango','Horsi','Seadr','Goldn','Seakn','Staryx','Starx2','MimeR',
  'Scyth','Jynxy','Eltr2','Magmar','Pinsr','Taur','Karpi','Garyd','Lapr','Dittr',
  'Eevee','Vapr','Joltr','Flarr','Pory','Omnit','Omast','Kabto','Kabtx','Aero',
  'Snorl','Articn','Zaprd','Moltr','Drati','Dragn','Dragx','Mewto','Mew',
];
// pad to 151
while (NAMES.length < 151) NAMES.push('???');
NAMES.length = 151;

// hue per pokedex number, deterministic-ish — only used as faint chip color
const colorFor = (n) => `oklch(0.92 0.04 ${(n * 37) % 360})`;

// Sketchy circle silhouette with number
function MonsterTile({ n, owned, hasPhoto, size = 56, showName = true, dense = false }) {
  const name = NAMES[n - 1];
  const bg = owned ? accent : paper;
  return (
    <div style={{
      position: 'relative',
      background: bg,
      border: `1.5px solid ${ink}`,
      borderRadius: 8,
      padding: dense ? '4px 4px 2px' : '6px 4px 4px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: dense ? 1 : 2,
      boxShadow: owned ? 'none' : `2px 2px 0 ${ink}`,
      fontFamily: hand,
    }}>
      {/* tiny CP-style number top-left */}
      <div style={{
        position: 'absolute', top: 2, left: 4,
        fontSize: 9, color: inkSoft, lineHeight: 1, fontFamily: sans,
      }}>#{String(n).padStart(3, '0')}</div>
      {/* owned check top-right */}
      {owned && (
        <div style={{
          position: 'absolute', top: 2, right: 3,
          fontSize: 13, lineHeight: 1, color: accentInk,
          transform: 'rotate(-12deg)', fontWeight: 700,
        }}>✓</div>
      )}
      {/* circle silhouette */}
      <div style={{
        width: size, height: size, marginTop: 8,
        borderRadius: '50%',
        border: `1.5px solid ${ink}`,
        background: hasPhoto ? cameraTint : colorFor(n),
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, color: inkSoft, fontFamily: sans,
        overflow: 'hidden',
      }}>
        {hasPhoto ? (
          <span style={{ fontSize: 18 }}>📷</span>
        ) : (
          <svg width={size - 8} height={size - 8} viewBox="0 0 40 40" style={{ opacity: 0.55 }}>
            {/* generic blob silhouette */}
            <path d={blobPath(n)} fill={ink} opacity="0.35" />
          </svg>
        )}
      </div>
      {showName && (
        <div style={{
          fontSize: dense ? 10 : 11,
          lineHeight: 1.05, marginTop: 2, textAlign: 'center',
          color: ink, fontFamily: hand,
          maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>{name}</div>
      )}
    </div>
  );
}

// rotate-through generic blob silhouettes (5 shapes)
function blobPath(n) {
  const shapes = [
    'M20 4c8 0 14 6 14 14s-4 18-14 18S6 26 6 18 12 4 20 4z',
    'M10 14c0-6 6-10 10-10s10 4 10 10c0 4-2 6-2 10s4 6 4 10-6 4-12 4-12 0-12-4 4-6 4-10-2-6-2-10z',
    'M20 4c10 0 14 8 14 16 0 6-4 12-14 12S6 26 6 20c0-2 2-4 2-8s2-8 12-8z',
    'M8 18c0-8 6-14 12-14s12 6 12 14c0 4-2 6-2 10s2 4 2 8H8c0-4 2-4 2-8s-2-6-2-10z',
    'M20 6c8 0 12 6 12 12 0 6 0 10-2 12s-6 4-10 4-8-2-10-4-2-6-2-12c0-6 4-12 12-12z',
  ];
  return shapes[(n - 1) % shapes.length];
}

// Random "owned" + "hasPhoto" set for demo
function buildState() {
  const owned = new Set([1,2,4,7,10,13,16,19,21,25,27,29,32,35,39,41,43,46,52,54,
    58,60,63,66,72,74,79,81,86,90,95,98,100,104,109,113,118,123,129,132,138,143,147]);
  const photo = new Set([1,4,7,25,52,74,143,147]);
  return { owned, photo };
}

// Sketchy progress ring
function ProgressRing({ value, total, size = 64, label }) {
  const r = (size / 2) - 6;
  const c = 2 * Math.PI * r;
  const pct = value / total;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 2" opacity="0.35" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={accentInk} strokeWidth="3.5"
          strokeDasharray={`${c * pct} ${c}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        fontFamily: hand, lineHeight: 1,
      }}>
        <div style={{ fontSize: size * 0.28, fontWeight: 700, color: ink }}>{value}</div>
        <div style={{ fontSize: size * 0.16, color: inkSoft }}>/ {total}</div>
        {label && <div style={{ fontSize: size * 0.13, color: inkSoft, marginTop: 2 }}>{label}</div>}
      </div>
    </div>
  );
}

// Sketchy chip
function Chip({ active, children, small }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: small ? '2px 8px' : '4px 10px',
      border: `1.5px solid ${ink}`,
      borderRadius: 999,
      background: active ? ink : paper,
      color: active ? paper : ink,
      fontFamily: hand, fontSize: small ? 12 : 13,
      boxShadow: active ? 'none' : `1.5px 1.5px 0 ${ink}`,
    }}>{children}</div>
  );
}

// Sketchy search bar
function SearchBar({ placeholder = 'Search…', value }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '6px 10px',
      border: `1.5px solid ${ink}`,
      borderRadius: 999,
      background: paper,
      fontFamily: hand,
      boxShadow: `2px 2px 0 ${ink}`,
    }}>
      <span style={{ fontSize: 14 }}>🔍</span>
      <span style={{ fontSize: 13, color: value ? ink : inkSoft, flex: 1 }}>
        {value || placeholder}
      </span>
    </div>
  );
}

// scribble underline
function Scribble({ w = 80, color = ink }) {
  return (
    <svg width={w} height="6" style={{ display: 'block' }}>
      <path d={`M2 3 Q ${w*0.25} 1 ${w*0.5} 3 T ${w-2} 3`}
        stroke={color} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

// FAB camera button
function FAB({ label = '📷', sub }) {
  return (
    <div style={{
      position: 'absolute', right: 14, bottom: 14,
      width: 56, height: 56, borderRadius: '50%',
      background: cameraTint, border: `2px solid ${ink}`,
      boxShadow: `3px 3px 0 ${ink}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 22, fontFamily: hand,
    }}>
      {label}
      {sub && (
        <div style={{
          position: 'absolute', bottom: -22, right: 0,
          fontSize: 10, color: inkSoft, fontFamily: hand, whiteSpace: 'nowrap',
        }}>{sub}</div>
      )}
    </div>
  );
}

// Annotation callout
function Note({ children, style }) {
  return (
    <div style={{
      fontFamily: hand, fontSize: 11, color: inkSoft,
      fontStyle: 'italic', ...style,
    }}>↳ {children}</div>
  );
}

// ─────────────────────────────────────────────────────────────
// V1 — Dense grid 4 columns (closest to reference)
// ─────────────────────────────────────────────────────────────
function V1Dense() {
  const { owned, photo } = buildState();
  return (
    <AndroidDevice width={412} height={820} title="">
      <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ padding: '10px 14px 8px', borderBottom: `1.5px dashed ${ink}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: hand, fontSize: 22, fontWeight: 700, lineHeight: 1 }}>My Pokédex</div>
              <Scribble w={110} />
              <div style={{ fontFamily: hand, fontSize: 12, color: inkSoft, marginTop: 2 }}>Gen 1 · 151 critters</div>
            </div>
            <ProgressRing value={43} total={151} size={66} />
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
            <Chip active small>#001 → 151</Chip>
            <Chip small>A → Z</Chip>
            <Chip small>🔍 search</Chip>
            <Chip small>✓ owned (43)</Chip>
            <Chip small>○ missing (108)</Chip>
          </div>
        </div>

        {/* Grid */}
        <div style={{ flex: 1, overflow: 'hidden', padding: '8px 10px 60px', position: 'relative' }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6,
          }}>
            {Array.from({ length: 60 }, (_, i) => i + 1).map(n => (
              <MonsterTile key={n} n={n} owned={owned.has(n)} hasPhoto={photo.has(n)} size={44} dense />
            ))}
          </div>
          <Note style={{ marginTop: 8 }}>
            scrolls vertically · tap any tile = toggle owned ✓
          </Note>
        </div>

        <FAB label="📷" sub="snap to fill tile" />
      </div>
    </AndroidDevice>
  );
}

// ─────────────────────────────────────────────────────────────
// V2 — 3 columns, photo replaces placeholder when taken
// ─────────────────────────────────────────────────────────────
function V2Photo() {
  const { owned, photo } = buildState();
  return (
    <AndroidDevice width={412} height={820} title="">
      <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '12px 14px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: hand, fontSize: 20, fontWeight: 700, lineHeight: 1 }}>Pokédex Gen I</div>
              <div style={{ fontFamily: hand, fontSize: 12, color: inkSoft }}>tap = own · long-press = 📷</div>
            </div>
            <ProgressRing value={43} total={151} size={56} />
          </div>
          <SearchBar value="char" />
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '4px 12px 60px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {Array.from({ length: 30 }, (_, i) => i + 1).map(n => (
              <MonsterTile key={n} n={n} owned={owned.has(n)} hasPhoto={photo.has(n)} size={66} />
            ))}
          </div>
          <Note style={{ marginTop: 10 }}>
            owned tiles flip from silhouette → your phone photo
          </Note>
        </div>

        <FAB label="📷" />
      </div>
    </AndroidDevice>
  );
}

// ─────────────────────────────────────────────────────────────
// V3 — Sections of 10 with mini progress per decade
// ─────────────────────────────────────────────────────────────
function V3Sections() {
  const { owned, photo } = buildState();
  const decades = [];
  for (let d = 0; d < 16; d++) {
    const start = d * 10 + 1;
    const end = Math.min(start + 9, 151);
    const ids = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    decades.push({ start, end, ids });
  }
  return (
    <AndroidDevice width={412} height={820} title="">
      <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '10px 14px 8px', borderBottom: `1.5px dashed ${ink}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: hand, fontSize: 20, fontWeight: 700, lineHeight: 1 }}>Decades</div>
              <Scribble w={70} />
              <div style={{ fontFamily: hand, fontSize: 12, color: inkSoft, marginTop: 2 }}>completion by 10s</div>
            </div>
            <ProgressRing value={43} total={151} size={56} />
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            <Chip active small>#</Chip>
            <Chip small>A-Z</Chip>
            <Chip small>🔍</Chip>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '6px 12px 16px' }}>
          {decades.slice(0, 4).map(({ start, end, ids }) => {
            const got = ids.filter(n => owned.has(n)).length;
            return (
              <div key={start} style={{ marginBottom: 10 }}>
                <div style={{
                  display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
                  fontFamily: hand, marginBottom: 4,
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>
                    #{String(start).padStart(3,'0')} – #{String(end).padStart(3,'0')}
                  </div>
                  <div style={{ fontSize: 12, color: inkSoft }}>{got} / {ids.length}</div>
                </div>
                {/* mini bar */}
                <div style={{ height: 6, border: `1.2px solid ${ink}`, borderRadius: 3, marginBottom: 6, position: 'relative', background: paperAlt }}>
                  <div style={{ position: 'absolute', inset: 0, width: `${(got/ids.length)*100}%`, background: accent, borderRight: got < ids.length ? `1.2px solid ${ink}` : 'none' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5 }}>
                  {ids.map(n => (
                    <MonsterTile key={n} n={n} owned={owned.has(n)} hasPhoto={photo.has(n)} size={36} dense showName={false} />
                  ))}
                </div>
              </div>
            );
          })}
          <Note>collapsable headers · jump nav on right edge</Note>
        </div>
      </div>
    </AndroidDevice>
  );
}

// ─────────────────────────────────────────────────────────────
// V4 — Compact 5-col + camera flow visible
// ─────────────────────────────────────────────────────────────
function V4Camera() {
  const { owned, photo } = buildState();
  return (
    <AndroidDevice width={412} height={820} title="">
      <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* sticky header */}
        <div style={{
          padding: '8px 12px',
          background: paperAlt,
          borderBottom: `1.5px solid ${ink}`,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <ProgressRing value={43} total={151} size={44} />
          <div style={{ flex: 1 }}>
            <SearchBar value="" placeholder="search 151…" />
          </div>
          <div style={{
            border: `1.5px solid ${ink}`, borderRadius: 6,
            padding: '4px 6px', fontFamily: hand, fontSize: 12,
            background: paper, boxShadow: `1.5px 1.5px 0 ${ink}`,
          }}>#↕</div>
        </div>

        {/* dense 5-col grid */}
        <div style={{ flex: 1, overflow: 'hidden', padding: '6px 8px 8px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4 }}>
            {Array.from({ length: 50 }, (_, i) => i + 1).map(n => (
              <MonsterTile key={n} n={n} owned={owned.has(n)} hasPhoto={photo.has(n)} size={36} dense showName={false} />
            ))}
          </div>
        </div>

        {/* camera capture overlay sample at bottom */}
        <div style={{
          margin: '0 12px 12px',
          border: `1.8px solid ${ink}`, borderRadius: 12,
          background: paper, padding: 10,
          boxShadow: `3px 3px 0 ${ink}`,
        }}>
          <div style={{ fontFamily: hand, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
            ✱ tap a tile → bottom sheet:
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <MonsterTile n={4} owned hasPhoto size={56} />
            <div style={{ flex: 1, fontFamily: hand, fontSize: 12, lineHeight: 1.3 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>#004 Ember</div>
              <div style={{ color: inkSoft }}>caught ✓</div>
              <div style={{ display: 'flex', gap: 4, marginTop: 4, flexWrap: 'wrap' }}>
                <Chip small>📷 retake</Chip>
                <Chip small>✗ release</Chip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AndroidDevice>
  );
}

// ─────────────────────────────────────────────────────────────
// V5 — Bonus: card flip / single hero pick
// ─────────────────────────────────────────────────────────────
function V5Heroic() {
  const { owned, photo } = buildState();
  return (
    <AndroidDevice width={412} height={820} title="">
      <div style={{ background: paper, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '12px 14px 6px', textAlign: 'center' }}>
          <div style={{ fontFamily: hand, fontSize: 22, fontWeight: 700 }}>Gotta photo 'em all</div>
          <Scribble w={160} />
        </div>

        {/* hero progress strip */}
        <div style={{ margin: '4px 14px 8px', padding: 10, border: `1.8px solid ${ink}`, borderRadius: 12, background: paperAlt, boxShadow: `3px 3px 0 ${ink}`, display: 'flex', gap: 12, alignItems: 'center' }}>
          <ProgressRing value={43} total={151} size={70} label="caught" />
          <div style={{ flex: 1, fontFamily: hand, fontSize: 12, lineHeight: 1.4 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>108 to go!</div>
            <div style={{ color: inkSoft }}>last caught: #143 Snorl</div>
            <div style={{ marginTop: 4 }}>
              <Chip small>📷 last photos</Chip>
            </div>
          </div>
        </div>

        {/* compact 6-col grid */}
        <div style={{ flex: 1, overflow: 'hidden', padding: '0 10px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '4px 4px' }}>
            <div style={{ fontFamily: hand, fontSize: 13, fontWeight: 700 }}>All 151</div>
            <div style={{ fontFamily: hand, fontSize: 11, color: inkSoft }}>tap = caught · hold = 📷</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 3 }}>
            {Array.from({ length: 84 }, (_, i) => i + 1).map(n => (
              <div key={n} style={{
                aspectRatio: '1',
                background: owned.has(n) ? accent : paper,
                border: `1.2px solid ${ink}`,
                borderRadius: 5,
                position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: sans, fontSize: 9, color: inkSoft,
              }}>
                {photo.has(n) ? '📷' : <span style={{ opacity: 0.5 }}>{String(n).padStart(3,'0')}</span>}
                {owned.has(n) && !photo.has(n) && (
                  <span style={{ position: 'absolute', top: -2, right: 0, fontSize: 11, color: accentInk, fontWeight: 700 }}>✓</span>
                )}
              </div>
            ))}
          </div>
          <Note style={{ marginTop: 8 }}>
            ultra-dense — hero cell shows the most-recent caught monster
          </Note>
        </div>
      </div>
    </AndroidDevice>
  );
}

// ─────────────────────────────────────────────────────────────
// Mount on canvas
// ─────────────────────────────────────────────────────────────
function App() {
  return (
    <div style={{
      width: '100vw', height: '100vh', overflow: 'hidden',
      background: '#e8e6df',
      fontFamily: hand,
    }}>
      <DesignCanvas>
        <DCSection id="grids" title="Pokédex Gen 1 · main views" subtitle="151 critters · tap to mark owned · 📷 to fill the tile">
          <DCArtboard id="v1" label="V1 · Dense 4-col (≈ reference)" width={412} height={820}>
            <V1Dense />
          </DCArtboard>
          <DCArtboard id="v2" label="V2 · Photo replaces silhouette" width={412} height={820}>
            <V2Photo />
          </DCArtboard>
          <DCArtboard id="v3" label="V3 · Sections of 10 + mini progress" width={412} height={820}>
            <V3Sections />
          </DCArtboard>
          <DCArtboard id="v4" label="V4 · Compact 5-col + capture sheet" width={412} height={820}>
            <V4Camera />
          </DCArtboard>
          <DCArtboard id="v5" label="V5 · Hero progress + 6-col ultra dense" width={412} height={820}>
            <V5Heroic />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
