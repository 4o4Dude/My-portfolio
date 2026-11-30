import { getDict, type Dict, type Locale } from "@/i18n";

/* Couvertures des projets, dessinées en code, en noir et blanc. viewBox 800 x 600. */

const ink = "var(--cv-ink, #f7f7f8)";
const soft = "var(--cv-soft, #a2a4ad)";
const fill = "var(--cv-fill, #26272d)";
const T = { fontFamily: "var(--font-rubik), sans-serif" };

type C = Dict["covers"];

function Box({ x, y, w, h, title, lines = [], strong = false }: { x: number; y: number; w: number; h: number; title: string; lines?: string[]; strong?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={strong ? ink : fill} />
      <text x={x + 18} y={y + 36} fontSize="27" fontWeight="500" fill={strong ? "#111215" : ink} style={T}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 18} y={y + 62 + i * 24} fontSize="21" fill={strong ? "#34363e" : soft} style={T}>
          {l}
        </text>
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - 12 * Math.cos(a - 0.45);
  const hy = y2 - 12 * Math.sin(a - 0.45);
  const kx = x2 - 12 * Math.cos(a + 0.45);
  const ky = y2 - 12 * Math.sin(a + 0.45);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth="2.5" />
      <path d={`M${x2},${y2} L${hx},${hy} L${kx},${ky} Z`} fill={ink} />
      {label && (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 12} fontSize="16" textAnchor="middle" fill={soft} style={T}>
          {label}
        </text>
      )}
    </g>
  );
}

function Infra() {
  return (
    <>
      <text x="40" y="70" fontSize="22" fontWeight="500" fill={ink} style={T}>Site 1</text>
      <text x="460" y="70" fontSize="22" fontWeight="500" fill={ink} style={T}>Site 2</text>
      <Box x={40} y={96} w={300} h={84} title="pfSense S1" lines={["WAN, LAN, LAN-ADMIN"]} strong />
      <Box x={40} y={204} w={300} h={110} title="10.1.0.0/27" lines={["rsyslog-s1", "Grafana, Fluent Bit"]} />
      <Box x={40} y={338} w={300} h={110} title="10.1.0.32/28" lines={["services-s1", "Loki, NetBox"]} />
      <Box x={460} y={96} w={300} h={84} title="pfSense S2" lines={["WAN, LAN, LAN-ADMIN"]} strong />
      <Box x={460} y={204} w={300} h={110} title="10.2.0.0/27" lines={["nginx-s2", "site web interne"]} />
      <Box x={460} y={338} w={300} h={110} title="10.2.0.32/28" lines={["bastion-s2", "SSH, fail2ban"]} />
      <g className="tunnel">
        <Arrow x1={346} y1={138} x2={454} y2={138} />
        <Arrow x1={454} y1={150} x2={346} y2={150} />
      </g>
      <rect className="pkt pkt-go" x="350" y="133" width="10" height="10" rx="2" fill={ink} />
      <rect className="pkt pkt-back" x="440" y="145" width="10" height="10" rx="2" fill={ink} />
      <text x="400" y="118" fontSize="15" textAnchor="middle" fill={soft} style={T}>VPN S2S</text>
      <text x="400" y="178" fontSize="15" textAnchor="middle" fill={soft} style={T}>10.255.0.0/30</text>
    </>
  );
}

function Tmtt({ c }: { c: C }) {
  return (
    <>
      <Box x={40} y={60} w={220} h={150} title="User" lines={["authenticate()", "mark_hour()", "update()"]} strong />
      <Box x={540} y={60} w={220} h={150} title="Ticket" lines={c.ticket} />
      <Box x={40} y={300} w={220} h={150} title="Manager" lines={["add_to_team()", "check_history()", "delete_from_team()"]} />
      <Box x={290} y={300} w={220} h={150} title="Admin" lines={["create_user(csv)", "assign_role()", "create_team()"]} />
      <Box x={540} y={300} w={220} h={150} title="Team" lines={["name", "members", "manager_id"]} />
      <Arrow x1={266} y1={135} x2={534} y2={135} label={c.pointsWith} />
      <Arrow x1={516} y1={375} x2={534} y2={375} />
      <Arrow x1={150} y1={294} x2={150} y2={216} />
    </>
  );
}

function Certprep({ c }: { c: C }) {
  const opts = ["Amazon CloudWatch", "AWS CloudTrail", "AWS Config", "Amazon Inspector"];
  return (
    <>
      <text x="40" y="66" fontSize="18" fill={soft} style={T}>{c.quizHead}</text>
      <text x="760" y="66" fontSize="18" textAnchor="end" fill={ink} style={T}>42:18</text>
      <rect x="40" y="86" width="720" height="6" rx="3" fill={fill} />
      <rect x="40" y="86" width="255" height="6" rx="3" fill={ink} />
      <text x="40" y="146" fontSize="25" fontWeight="500" fill={ink} style={T}>{c.quizQ[0]}</text>
      <text x="40" y="178" fontSize="25" fontWeight="500" fill={ink} style={T}>{c.quizQ[1]}</text>
      {opts.map((o, i) => (
        <g key={o}>
          <rect x="40" y={214 + i * 72} width="720" height="58" rx="6" fill={i === 1 ? ink : fill} />
          <text x="64" y={250 + i * 72} fontSize="19" fontWeight="500" fill={i === 1 ? "#111215" : soft} style={T}>{i + 1}</text>
          <text x="100" y={250 + i * 72} fontSize="19" fill={i === 1 ? "#111215" : ink} style={T}>{o}</text>
        </g>
      ))}
    </>
  );
}


function ArchAnsible() {
  const tags = ["base", "paquets", "dotfiles", "systeme", "services", "bureau"];
  return (
    <>
      <rect x="40" y="50" width="720" height="70" rx="6" fill={ink} />
      <text x="64" y="94" fontSize="22" fontWeight="500" fill="#111215" style={T}>ansible-playbook site.yml -K</text>
      {tags.map((t, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 40 + col * 250;
        const y = 200 + row * 160;
        return (
          <g key={t} className="tag" style={{ animationDelay: `${i * 0.5}s` }}>
            <rect x={x} y={y} width="220" height="96" rx="6" fill={fill} />
            <text x={x + 18} y={y + 40} fontSize="15" fill={soft} style={T}>--tags</text>
            <text x={x + 18} y={y + 72} fontSize="26" fontWeight="500" fill={ink} style={T}>{t}</text>
            {col < 2 && <Arrow x1={x + 222} y1={y + 48} x2={x + 248} y2={y + 48} />}
          </g>
        );
      })}
    </>
  );
}

const boxes: Record<string, string> = {
  "infra-hybride": "20 36 760 432",
  tmtt: "20 40 760 430",
  certprep: "20 30 760 530",
  "arch-ansible": "20 30 760 446",
};

const covers: Record<string, (p: { c: C }) => React.ReactElement> = {
  "infra-hybride": Infra,
  tmtt: Tmtt,
  certprep: Certprep,
  "arch-ansible": ArchAnsible,
};

export function hasCover(slug: string) {
  return slug in covers;
}

export default function Cover({ slug, lang, label, className }: { slug: string; lang: Locale; label: string; className?: string }) {
  const Draw = covers[slug];
  if (!Draw) return null;
  return (
    <svg className={className} viewBox={boxes[slug]} role="img" aria-label={label}>
      <rect x="0" y="0" width="800" height="600" fill="var(--cv-bg, #111215)" />
      <Draw c={getDict(lang).covers} />
    </svg>
  );
}
