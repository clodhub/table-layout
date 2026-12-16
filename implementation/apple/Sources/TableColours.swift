public struct TableColours: Codable, Equatable, Sendable {
    public let table, tableEdge: ThemeColour
}

public func tableColours(_ tokens: ThemeTokens) -> TableColours {
    let base = tokens.colour.surface.base
    return TableColours(
        table: colourOver(extraColour(tokens, "table") ?? withLightness(tokens.colour.action.primary, 0.2), base),
        tableEdge: colourOver(extraColour(tokens, "tableEdge") ?? tokens.colour.action.primary, base))
}
