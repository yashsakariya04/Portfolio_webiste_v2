import { Box, Database, Network } from "lucide-react";

// One isometric projection shared by all three boards and their etched details.
const surface =
  "M-12 -75 Q0 -81 12 -75 L141 -7 Q154 0 141 7 L12 75 Q0 81 -12 75 L-141 7 Q-154 0 -141 -7 Z";
const edge =
  "M-147.5 0 Q-147 4 -141 7 L-12 75 Q0 81 12 75 L141 7 Q147 4 147.5 0 V18 Q147 22 141 25 L12 93 Q0 99 -12 93 L-141 25 Q-147 22 -147.5 18Z";
const nodes = [
  [-62, 0],
  [-30, -25],
  [26, -26],
  [65, -2],
  [29, 25],
  [-27, 27],
  [0, 0],
];
function Board({ y, kind }: { y: number; kind: "cloud" | "blue" | "base" }) {
  const blue = kind === "blue";
  return (
    <g transform={`translate(300 ${y})`}>
      <ellipse
        cy="45"
        rx="114"
        ry="52"
        fill="#244cb7"
        opacity=".24"
        filter="url(#blur)"
      />
      <path
        d={edge}
        fill={blue ? "url(#deep)" : "url(#ice)"}
        stroke={blue ? "#214de2" : "#92b2f8"}
        strokeWidth=".85"
      />
      <path
        d={surface}
        transform="translate(0 15)"
        fill="none"
        stroke="white"
        opacity=".45"
      />
      <path
        d={surface}
        fill={`url(#${kind})`}
        stroke={blue ? "#82baff" : "#97b6f2"}
        strokeWidth="1.3"
      />
      <path
        d={surface}
        transform="scale(.965)"
        fill="none"
        stroke="white"
        opacity=".85"
      />
      <g transform="matrix(1 .527 -1 .527 0 0)" fill="none">
        <rect
          x="-63"
          y="-63"
          width="126"
          height="126"
          rx="8"
          stroke={blue ? "#9ac7ff" : "#90aff2"}
          strokeWidth=".75"
          strokeDasharray="3 3"
        />
        {[0, 90, 180, 270].map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle})`}
            stroke={blue ? "#a8caff" : "#8cabf4"}
            strokeWidth=".8"
          >
            {[-40, -32, -24, -16, -8, 0, 8, 16, 24, 32, 40].map((x, i) => (
              <path
                key={x}
                opacity=".7"
                d={`M${x} 72 v-${i % 3 === 0 ? 8 : 4}`}
              />
            ))}
            <circle cx="55" cy="55" r="2.7" fill="#fff" />
          </g>
        ))}
      </g>
      {kind === "cloud" && (
        <g stroke="#2e5ce4" strokeWidth="3" strokeLinejoin="round" fill="none">
          <path d="M-62 0L-30 -25L26 -26L65 -2L29 25L-27 27Z M-62 0L0 0L26 -26M-30 -25L0 0L29 25M-27 27L0 0L65 -2" />
          {nodes.map(([x, cy], i) => (
            <g key={x}>
              <ellipse
                cx={x}
                cy={cy + 2}
                rx={i === 6 ? 12 : 8}
                ry={i === 6 ? 7 : 5}
                fill="#1646ce"
              />
              <ellipse
                cx={x}
                cy={cy - 1}
                rx={i === 6 ? 12 : 8}
                ry={i === 6 ? 7 : 5}
                fill={i === 6 ? "#446afa" : "white"}
              />
            </g>
          ))}
        </g>
      )}
      <g transform="matrix(1 .527 0 1 -122 25)">
        {[0, 9, 18].map((x) => (
          <circle key={x} cx={x} r="2.1" fill={blue ? "white" : "#3264ec"} />
        ))}
      </g>
      <g
        transform="matrix(1 -.527 0 1 70 51)"
        fill={blue ? "#abc9ff" : "#668bdf"}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 4} width="1.6" y="-4" height="8" rx=".8" />
        ))}
      </g>
    </g>
  );
}
export default function Stack() {
  return (
    <div
      className="stack"
      role="img"
      aria-label="Conceptual AI system with agent, retrieval and backend layers"
    >
      <svg viewBox="0 0 600 420" aria-hidden="true">
        <defs>
          <pattern
            id="grid"
            width="56"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 15L28 0 56 15 28 30Z"
              stroke="#b1c6ee"
              fill="none"
              strokeWidth=".7"
            />
            <circle cx="28" r="1.35" fill="#7397e7" />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".35" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="field">
            <ellipse cx="300" cy="222" rx="310" ry="210" fill="url(#fade)" />
          </mask>
          <filter id="blur" x="-60%" y="-100%" width="220%" height="300%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <linearGradient id="ice">
            <stop stopColor="#b6cdff" />
            <stop offset=".045" stopColor="#eff7ff" />
            <stop offset=".42" stopColor="#bbd2ff" />
            <stop offset=".49" stopColor="#d9ecff" />
            <stop offset=".54" stopColor="#95b4f8" />
            <stop offset=".92" stopColor="#aac5fe" />
            <stop offset="1" stopColor="#deebff" />
          </linearGradient>
          <linearGradient id="deep">
            <stop stopColor="#315beb" />
            <stop offset=".04" stopColor="#7cafff" />
            <stop offset=".46" stopColor="#294ce7" />
            <stop offset=".50" stopColor="#4e7fff" />
            <stop offset=".54" stopColor="#183bcb" />
            <stop offset=".95" stopColor="#2653e7" />
            <stop offset="1" stopColor="#609aff" />
          </linearGradient>
          <linearGradient id="cloud" x2=".3" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".45" stopColor="#f3f9ff" />
            <stop offset="1" stopColor="#d5e5ff" />
          </linearGradient>
          <linearGradient id="base" x2=".2" y2="1">
            <stop stopColor="#9ab5fe" />
            <stop offset="1" stopColor="#eef6ff" />
          </linearGradient>
          <linearGradient id="blue" x2=".25" y2="1">
            <stop stopColor="#1948d4" />
            <stop offset=".62" stopColor="#3969ff" />
            <stop offset="1" stopColor="#669afa" />
          </linearGradient>
        </defs>
        <g mask="url(#field)">
          <path fill="#edf4ff" d="M0 0H600V420H0Z" />
          <path fill="url(#grid)" opacity=".83" d="M0 0H600V420H0Z" />
        </g>
        <g
          stroke="#90b1fb"
          fill="none"
          strokeWidth="1.3"
          strokeLinejoin="round"
        >
          <path d="M302 321l-94 50 -58 -31 -57 30M300 303l-92 49 -120 -64 -57 30M220 268l-45 24 -120 -64M330 313l71 38 135 -72M344 305l57 30 135 -72 43 23M434 246l70 -37 60 32M206 180l-113 -60 -40 21M224 174l-96 -51 61 -33M359 112l83 -44 66 35" />
          <path
            strokeDasharray="4 5"
            d="M173 120V270M427 120V270M300 270V383M245 87V45M353 84V41"
          />
          {[
            [93, 370],
            [31, 318],
            [55, 228],
            [536, 279],
            [579, 286],
            [564, 241],
            [53, 141],
            [189, 90],
            [508, 103],
            [300, 383],
            [93, 120],
            [401, 351],
            [208, 352],
          ].map(([x, y]) => (
            <circle
              key={x + "-" + y}
              cx={x}
              cy={y}
              r="3.3"
              fill="white"
              stroke="#648cea"
            />
          ))}
        </g>
        <Board kind="base" y={270} />
        <Board kind="blue" y={198} />
        <Board kind="cloud" y={126} />
        <g stroke="#537ee7" fill="none" strokeWidth="1.35">
          <path d="M396 110l53 -46h32M195 197l-56 -37H90M392 292l54 -30h40" />
          {[
            [396, 110],
            [195, 197],
            [392, 292],
          ].map(([x, y]) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r="8"
                fill="#a9c5ff"
                fillOpacity=".6"
                stroke="none"
              />
              <circle
                cx={x}
                cy={y}
                r="4.8"
                fill="#305ff3"
                stroke="white"
                strokeWidth="2"
              />
            </g>
          ))}
        </g>
      </svg>
      <span className="agents">
        <Network />
        AI Agents
      </span>
      <span className="rag">
        <Database />
        RAG
      </span>
      <span className="apis">
        <Box />
        Backend
      </span>
    </div>
  );
}
