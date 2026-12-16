import { colourOver, extraColour, withLightness } from "../../theme/web/index.ts";
import type { Tokens } from "../../theme/web/index.ts";

export interface TableColours { table: string; tableEdge: string }

export function tableColours(tokens: Tokens): TableColours {
  const base = tokens.colour.surface.base;
  return {
    table: colourOver(extraColour(tokens, "table") ?? withLightness(tokens.colour.action.primary, 0.2), base),
    tableEdge: colourOver(extraColour(tokens, "tableEdge") ?? tokens.colour.action.primary, base),
  };
}
