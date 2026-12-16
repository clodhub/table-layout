package com.clodhub.tablelayout

import com.clodhub.theme.*

data class TableColours(val table: Long, val tableEdge: Long)

fun tableColours(tokens: ThemeTokens): TableColours {
    val base = tokens.colour.surface.base
    return TableColours(
        colourOver(extraColour(tokens, "table") ?: withLightness(tokens.colour.action.primary, 0.2), base),
        colourOver(extraColour(tokens, "tableEdge") ?: tokens.colour.action.primary, base))
}
