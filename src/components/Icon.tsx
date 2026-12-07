import React from "react";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

export type IconName =
  | "home"
  | "tours"
  | "trips"
  | "chat"
  | "user"
  | "heart"
  | "gear"
  | "passport"
  | "bell"
  | "play"
  | "help"
  | "search"
  | "back"
  | "chev"
  | "check"
  | "close"
  | "send"
  | "pencil"
  | "arrowRight"
  | "arrowUp"
  | "share"
  | "clock"
  | "spark"
  | "menu";

const HEART =
  "M12 20.3s-6.6-4.2-8.9-7.5C1.5 10.4 2.6 6.6 6 5.7c2.4-.6 4.3.4 6 2.3 1.7-1.9 3.6-2.9 6-2.3 3.4.9 4.5 4.7 2.9 7.1-2.3 3.3-8.9 7.5-8.9 7.5z";

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  filled?: boolean;
};

export function Icon({
  name,
  size = 22,
  color = "#1e3a63",
  strokeWidth = 1.9,
  filled = false,
}: Props) {
  const common = {
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };

  let content: React.ReactNode;

  switch (name) {
    case "home":
      content = (
        <Path
          {...common}
          d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"
        />
      );
      break;
    case "tours":
      content = (
        <>
          <Rect {...common} x={4} y={8} width={16} height={12} rx={2.5} />
          <Path
            {...common}
            d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"
          />
        </>
      );
      break;
    case "trips":
      content = (
        <>
          <Rect {...common} x={4} y={8} width={16} height={12} rx={2.5} />
          <Path
            {...common}
            d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"
          />
        </>
      );
      break;
    case "chat":
      content = (
        <Path
          {...common}
          d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9l-5 4z"
        />
      );
      break;
    case "user":
      content = (
        <>
          <Circle {...common} cx={12} cy={8} r={4} />
          <Path {...common} d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
        </>
      );
      break;
    case "heart":
      content = (
        <Path
          {...common}
          fill={filled ? color : "none"}
          d={HEART}
        />
      );
      break;
    case "gear":
      content = (
        <>
          <Circle {...common} cx={12} cy={12} r={3.2} />
          <Path
            {...common}
            d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"
          />
        </>
      );
      break;
    case "passport":
      content = (
        <>
          <Rect {...common} x={5} y={4} width={14} height={16} rx={2} />
          <Circle {...common} cx={10} cy={10} r={2} />
          <Path {...common} d="M14 9h3M14 12h3M8 16h9" />
        </>
      );
      break;
    case "bell":
      content = (
        <>
          <Path
            {...common}
            d="M18 15v-4a6 6 0 1 0-12 0v4l-1.6 2.6h15.2z"
          />
          <Path {...common} d="M10.3 20a1.9 1.9 0 0 0 3.4 0" />
        </>
      );
      break;
    case "play":
      content = (
        <>
          <Rect {...common} x={4} y={3} width={16} height={18} rx={4} />
          <Path {...common} d="M10 9l5 3-5 3z" />
        </>
      );
      break;
    case "help":
      content = (
        <>
          <Circle {...common} cx={12} cy={12} r={9} />
          <Path
            {...common}
            d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"
          />
        </>
      );
      break;
    case "search":
      content = (
        <>
          <Circle {...common} cx={11} cy={11} r={7} />
          <Line {...common} x1={16.2} y1={16.2} x2={20} y2={20} />
        </>
      );
      break;
    case "back":
      content = (
        <Path
          {...common}
          strokeWidth={strokeWidth + 0.3}
          d="M15 5l-7 7 7 7"
        />
      );
      break;
    case "chev":
      content = <Path {...common} d="M9 5l7 7-7 7" />;
      break;
    case "check":
      content = (
        <Path
          {...common}
          strokeWidth={Math.max(2.4, strokeWidth)}
          d="M5 12.5l4.5 4.5L19 7.5"
        />
      );
      break;
    case "close":
      content = <Path {...common} d="M6 6l12 12M18 6L6 18" />;
      break;
    case "send":
      content = (
        <Path
          fill={color}
          d="M21.5 2.5 2.9 10.1c-.8.3-.8 1.4 0 1.7l6.1 2.2 2.2 6.1c.3.8 1.4.8 1.7 0z"
        />
      );
      break;
    case "pencil":
      content = (
        <Path
          {...common}
          d="M4 20l4-1L19.5 7.5a2.1 2.1 0 0 0-3-3L5 16z"
        />
      );
      break;
    case "arrowRight":
      content = (
        <Path
          {...common}
          strokeWidth={strokeWidth + 0.3}
          d="M4 12h15M13 6l6 6-6 6"
        />
      );
      break;
    case "arrowUp":
      content = (
        <Path
          {...common}
          strokeWidth={strokeWidth + 0.5}
          d="M12 19V5M6 11l6-6 6 6"
        />
      );
      break;
    case "share":
      content = (
        <Path
          {...common}
          d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"
        />
      );
      break;
    case "clock":
      content = (
        <>
          <Circle {...common} cx={12} cy={12} r={9} />
          <Path {...common} d="M12 7v5l3 2" />
        </>
      );
      break;
    case "spark":
      content = (
        <>
          <Path {...common} d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2z" />
        </>
      );
      break;
    case "menu":
      content = (
        <Path {...common} strokeWidth={strokeWidth + 0.1} d="M4 7h16M4 12h16M4 17h16" />
      );
      break;
    default:
      content = null;
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {content}
    </Svg>
  );
}
