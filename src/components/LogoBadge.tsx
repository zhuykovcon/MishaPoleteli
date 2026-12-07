import React from "react";
import Svg, { Circle, Ellipse, Path, Text as SvgText } from "react-native-svg";

export function LogoBadge({
  size = 216,
  color = "#ffffff",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 220 220">
      <Circle
        cx={110}
        cy={110}
        r={104}
        fill="none"
        stroke={color}
        strokeWidth={4}
      />
      <Circle
        cx={110}
        cy={110}
        r={94}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <Circle
        cx={110}
        cy={114}
        r={33}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
      />
      <Ellipse
        cx={110}
        cy={114}
        rx={13}
        ry={33}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
      />
      <Path
        d="M 77 114 H 143"
        stroke={color}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d="M 62 102 L 156 80 L 160 90 L 98 116 L 84 116 Z"
        fill={color}
      />
      <Path d="M 98 116 L 84 128 L 90 116 Z" fill={color} opacity={0.85} />
      <SvgText
        x={110}
        y={62}
        fontSize={27}
        fontWeight="700"
        fill={color}
        letterSpacing={7}
        textAnchor="middle"
      >
        МИША
      </SvgText>
      <SvgText
        x={110}
        y={198}
        fontSize={21}
        fontWeight="700"
        fill={color}
        letterSpacing={4.5}
        textAnchor="middle"
      >
        ПОЛЕТЕЛИ
      </SvgText>
    </Svg>
  );
}
