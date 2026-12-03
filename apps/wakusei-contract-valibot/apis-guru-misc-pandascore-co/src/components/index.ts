import * as v from 'valibot'

export const IncidentChangeTypeSchema = v.picklist(['creation', 'deletion', 'update'])

export type IncidentChangeTypeSchema = v.InferOutput<typeof IncidentChangeTypeSchema>

export const LeagueIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LeagueIDSchema = v.InferOutput<typeof LeagueIDSchema>

export const MatchIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MatchIDSchema = v.InferOutput<typeof MatchIDSchema>

export const PlayerIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PlayerIDSchema = v.InferOutput<typeof PlayerIDSchema>

export const SerieIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type SerieIDSchema = v.InferOutput<typeof SerieIDSchema>

export const TeamIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type TeamIDSchema = v.InferOutput<typeof TeamIDSchema>

export const TournamentIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type TournamentIDSchema = v.InferOutput<typeof TournamentIDSchema>

export const IncidentIDSchema = v.pipe(
  v.union([
    LeagueIDSchema,
    MatchIDSchema,
    PlayerIDSchema,
    SerieIDSchema,
    TeamIDSchema,
    TournamentIDSchema,
  ]),
  v.description('An incident ID'),
)

export type IncidentIDSchema = v.InferOutput<typeof IncidentIDSchema>

export const IncidentModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type IncidentModifiedAtSchema = v.InferOutput<typeof IncidentModifiedAtSchema>

export const LeagueImageURLSchema = v.pipe(v.string(), v.url())

export type LeagueImageURLSchema = v.InferOutput<typeof LeagueImageURLSchema>

export const LeagueModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type LeagueModifiedAtSchema = v.InferOutput<typeof LeagueModifiedAtSchema>

export const LeagueNameSchema = v.string()

export type LeagueNameSchema = v.InferOutput<typeof LeagueNameSchema>

export const SerieBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type SerieBeginAtSchema = v.InferOutput<typeof SerieBeginAtSchema>

export const SerieDescriptionSchema = v.string()

export type SerieDescriptionSchema = v.InferOutput<typeof SerieDescriptionSchema>

export const SerieEndAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type SerieEndAtSchema = v.InferOutput<typeof SerieEndAtSchema>

export const SerieFullNameSchema = v.string()

export type SerieFullNameSchema = v.InferOutput<typeof SerieFullNameSchema>

export const SerieModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type SerieModifiedAtSchema = v.InferOutput<typeof SerieModifiedAtSchema>

export const SerieNameSchema = v.string()

export type SerieNameSchema = v.InferOutput<typeof SerieNameSchema>

export const SerieSeasonSchema = v.string()

export type SerieSeasonSchema = v.InferOutput<typeof SerieSeasonSchema>

export const SerieSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type SerieSlugSchema = v.InferOutput<typeof SerieSlugSchema>

export const SerieTierSchema = v.string()

export type SerieTierSchema = v.InferOutput<typeof SerieTierSchema>

export const OpponentIDSchema = v.union([PlayerIDSchema, TeamIDSchema])

export type OpponentIDSchema = v.InferOutput<typeof OpponentIDSchema>

export const OpponentTypeSchema = v.picklist(['Player', 'Team'])

export type OpponentTypeSchema = v.InferOutput<typeof OpponentTypeSchema>

export const SerieYearSchema = v.pipe(v.number(), v.integer(), v.minValue(2012))

export type SerieYearSchema = v.InferOutput<typeof SerieYearSchema>

export const BaseSerieSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(SerieBeginAtSchema), v.metadata({ deprecated: false })),
    description: v.pipe(v.nullable(SerieDescriptionSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(SerieEndAtSchema), v.metadata({ deprecated: false })),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: v.pipe(v.nullable(SerieNameSchema), v.metadata({ deprecated: false })),
    season: v.pipe(v.nullable(SerieSeasonSchema), v.metadata({ deprecated: false })),
    slug: SerieSlugSchema,
    tier: v.pipe(v.nullable(SerieTierSchema), v.metadata({ deprecated: false })),
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
    year: SerieYearSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type BaseSerieSchema = v.InferOutput<typeof BaseSerieSchema>

export const BaseSeriesSchema = v.array(BaseSerieSchema)

export type BaseSeriesSchema = v.InferOutput<typeof BaseSeriesSchema>

export const LeagueSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9:_-]+$/), v.minCodePoints(1))

export type LeagueSlugSchema = v.InferOutput<typeof LeagueSlugSchema>

export const LeagueURLSchema = v.pipe(v.string(), v.url())

export type LeagueURLSchema = v.InferOutput<typeof LeagueURLSchema>

export const VideogameVersionSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/))

export type VideogameVersionSchema = v.InferOutput<typeof VideogameVersionSchema>

export const LeagueVideogameLoLSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(1),
    name: v.literal('LoL'),
    slug: v.literal('league-of-legends'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameLoLSchema = v.InferOutput<typeof LeagueVideogameLoLSchema>

export const LeagueVideogameCSGOSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(3),
    name: v.literal('CS:GO'),
    slug: v.literal('cs-go'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameCSGOSchema = v.InferOutput<typeof LeagueVideogameCSGOSchema>

export const LeagueVideogameDota2Schema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(4),
    name: v.literal('Dota 2'),
    slug: v.literal('dota-2'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameDota2Schema = v.InferOutput<typeof LeagueVideogameDota2Schema>

export const LeagueVideogameOverwatchSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(14),
    name: v.literal('Overwatch'),
    slug: v.literal('ow'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameOverwatchSchema = v.InferOutput<typeof LeagueVideogameOverwatchSchema>

export const LeagueVideogamePUBGSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(20),
    name: v.literal('PUBG'),
    slug: v.literal('pubg'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogamePUBGSchema = v.InferOutput<typeof LeagueVideogamePUBGSchema>

export const LeagueVideogameRocketLeagueSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(22),
    name: v.literal('Rocket League'),
    slug: v.literal('rl'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameRocketLeagueSchema = v.InferOutput<
  typeof LeagueVideogameRocketLeagueSchema
>

export const LeagueVideogameCodmwSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(23),
    name: v.literal('Call of Duty'),
    slug: v.literal('cod-mw'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameCodmwSchema = v.InferOutput<typeof LeagueVideogameCodmwSchema>

export const LeagueVideogameR6siegeSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(24),
    name: v.literal('Rainbow 6 Siege'),
    slug: v.literal('r6-siege'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameR6siegeSchema = v.InferOutput<typeof LeagueVideogameR6siegeSchema>

export const LeagueVideogameFifaSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(25),
    name: v.literal('FIFA'),
    slug: v.literal('fifa'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameFifaSchema = v.InferOutput<typeof LeagueVideogameFifaSchema>

export const LeagueVideogameValorantSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(26),
    name: v.literal('Valorant'),
    slug: v.literal('valorant'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameValorantSchema = v.InferOutput<typeof LeagueVideogameValorantSchema>

export const LeagueVideogameSchema = v.union([
  LeagueVideogameLoLSchema,
  LeagueVideogameCSGOSchema,
  LeagueVideogameDota2Schema,
  LeagueVideogameOverwatchSchema,
  LeagueVideogamePUBGSchema,
  LeagueVideogameRocketLeagueSchema,
  LeagueVideogameCodmwSchema,
  LeagueVideogameR6siegeSchema,
  LeagueVideogameFifaSchema,
  LeagueVideogameValorantSchema,
])

export type LeagueVideogameSchema = v.InferOutput<typeof LeagueVideogameSchema>

export const LeagueSchema = v.pipe(
  v.strictObject({
    id: LeagueIDSchema,
    image_url: v.pipe(v.nullable(LeagueImageURLSchema), v.metadata({ deprecated: false })),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: v.pipe(v.nullable(LeagueURLSchema), v.metadata({ deprecated: false })),
    videogame: LeagueVideogameSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueSchema = v.InferOutput<typeof LeagueSchema>

export const IncidentOfTypeLeagueSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: LeagueSchema,
    type: v.literal('league'),
  }),
  v.description('An added or changed league'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypeLeagueSchema = v.InferOutput<typeof IncidentOfTypeLeagueSchema>

export const MatchBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchBeginAtSchema = v.InferOutput<typeof MatchBeginAtSchema>

export const MatchDetailedStatsSchema = v.pipe(
  v.boolean(),
  v.description('Whether the match offers full stats'),
)

export type MatchDetailedStatsSchema = v.InferOutput<typeof MatchDetailedStatsSchema>

export const MatchIsDrawSchema = v.pipe(
  v.boolean(),
  v.description('Whether result of the match is a draw'),
)

export type MatchIsDrawSchema = v.InferOutput<typeof MatchIsDrawSchema>

export const MatchEndAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchEndAtSchema = v.InferOutput<typeof MatchEndAtSchema>

export const MatchIsForfeitSchema = v.pipe(
  v.boolean(),
  v.description('Whether match was forfeited'),
)

export type MatchIsForfeitSchema = v.InferOutput<typeof MatchIsForfeitSchema>

export const GameBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type GameBeginAtSchema = v.InferOutput<typeof GameBeginAtSchema>

export const GameCompleteSchema = v.pipe(
  v.boolean(),
  v.description("Whether game data are complete and won't change"),
)

export type GameCompleteSchema = v.InferOutput<typeof GameCompleteSchema>

export const GameDetailedStatsSchema = v.pipe(
  v.boolean(),
  v.description('Whether the game offers full stats'),
)

export type GameDetailedStatsSchema = v.InferOutput<typeof GameDetailedStatsSchema>

export const GameEndAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type GameEndAtSchema = v.InferOutput<typeof GameEndAtSchema>

export const GameIsFinishedSchema = v.pipe(v.boolean(), v.description('Whether game is finished'))

export type GameIsFinishedSchema = v.InferOutput<typeof GameIsFinishedSchema>

export const GameIsForfeitSchema = v.pipe(v.boolean(), v.description('Whether game is forfeit'))

export type GameIsForfeitSchema = v.InferOutput<typeof GameIsForfeitSchema>

export const LoLGameIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLGameIDSchema = v.InferOutput<typeof LoLGameIDSchema>

export const CSGOGameIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CSGOGameIDSchema = v.InferOutput<typeof CSGOGameIDSchema>

export const OwGameIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type OwGameIDSchema = v.InferOutput<typeof OwGameIDSchema>

export const Dota2GameIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Dota2GameIDSchema = v.InferOutput<typeof Dota2GameIDSchema>

export const PUBGGameIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PUBGGameIDSchema = v.InferOutput<typeof PUBGGameIDSchema>

export const GameIDSchema = v.pipe(
  v.union([LoLGameIDSchema, CSGOGameIDSchema, OwGameIDSchema, Dota2GameIDSchema, PUBGGameIDSchema]),
  v.description('A game ID'),
)

export type GameIDSchema = v.InferOutput<typeof GameIDSchema>

export const GameLengthSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type GameLengthSchema = v.InferOutput<typeof GameLengthSchema>

export const GamePositionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type GamePositionSchema = v.InferOutput<typeof GamePositionSchema>

export const GameStatusSchema = v.picklist(['finished', 'not_played', 'not_started', 'running'])

export type GameStatusSchema = v.InferOutput<typeof GameStatusSchema>

export const GameVideoUrlSchema = v.pipe(v.string(), v.url())

export type GameVideoUrlSchema = v.InferOutput<typeof GameVideoUrlSchema>

export const GameWinnerSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type GameWinnerSchema = v.InferOutput<typeof GameWinnerSchema>

export const GameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: GameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type GameSchema = v.InferOutput<typeof GameSchema>

export const GamesSchema = v.array(GameSchema)

export type GamesSchema = v.InferOutput<typeof GamesSchema>

export const BaseLeagueSchema = v.pipe(
  v.strictObject({
    id: LeagueIDSchema,
    image_url: v.pipe(v.nullable(LeagueImageURLSchema), v.metadata({ deprecated: false })),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    slug: LeagueSlugSchema,
    url: v.pipe(v.nullable(LeagueURLSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BaseLeagueSchema = v.InferOutput<typeof BaseLeagueSchema>

export const MatchLiveOpensAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchLiveOpensAtSchema = v.InferOutput<typeof MatchLiveOpensAtSchema>

export const MatchLiveIsSupportedSchema = v.pipe(
  v.boolean(),
  v.description('Whether live is supported'),
)

export type MatchLiveIsSupportedSchema = v.InferOutput<typeof MatchLiveIsSupportedSchema>

export const MatchLiveURLSchema = v.pipe(v.string(), v.url())

export type MatchLiveURLSchema = v.InferOutput<typeof MatchLiveURLSchema>

export const MatchLiveSchema = v.pipe(
  v.strictObject({
    opens_at: v.pipe(v.nullable(MatchLiveOpensAtSchema), v.metadata({ deprecated: false })),
    supported: MatchLiveIsSupportedSchema,
    url: v.pipe(v.nullable(MatchLiveURLSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type MatchLiveSchema = v.InferOutput<typeof MatchLiveSchema>

export const MatchEmbedLiveVideoURLDeprecatedSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('Use `.streams.official.embed_url` instead'),
)

export type MatchEmbedLiveVideoURLDeprecatedSchema = v.InferOutput<
  typeof MatchEmbedLiveVideoURLDeprecatedSchema
>

export const MatchTypeSchema = v.picklist(['best_of', 'custom', 'first_to', 'ow_best_of'])

export type MatchTypeSchema = v.InferOutput<typeof MatchTypeSchema>

export const MatchModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchModifiedAtSchema = v.InferOutput<typeof MatchModifiedAtSchema>

export const MatchNameSchema = v.string()

export type MatchNameSchema = v.InferOutput<typeof MatchNameSchema>

export const GameCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('Number of games'),
)

export type GameCountSchema = v.InferOutput<typeof GameCountSchema>

export const MatchOfficialStreamURLSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('Use `.streams.official.raw_url` instead'),
)

export type MatchOfficialStreamURLSchema = v.InferOutput<typeof MatchOfficialStreamURLSchema>

export const PlayerBirthYearSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0)),
  v.description('Not present if the client did not subscribe to the appropriate plan.'),
)

export type PlayerBirthYearSchema = v.InferOutput<typeof PlayerBirthYearSchema>

export const PlayerBirthdaySchema = v.pipe(
  v.string(),
  v.description('Not present if the client did not subscribe to the appropriate plan.'),
)

export type PlayerBirthdaySchema = v.InferOutput<typeof PlayerBirthdaySchema>

export const PlayerFirstNameSchema = v.string()

export type PlayerFirstNameSchema = v.InferOutput<typeof PlayerFirstNameSchema>

export const PlayerHometownSchema = v.string()

export type PlayerHometownSchema = v.InferOutput<typeof PlayerHometownSchema>

export const PlayerImageURLSchema = v.pipe(v.string(), v.url())

export type PlayerImageURLSchema = v.InferOutput<typeof PlayerImageURLSchema>

export const PlayerLastNameSchema = v.string()

export type PlayerLastNameSchema = v.InferOutput<typeof PlayerLastNameSchema>

export const PlayerNameSchema = v.string()

export type PlayerNameSchema = v.InferOutput<typeof PlayerNameSchema>

export const PlayerNationalitySchema = v.string()

export type PlayerNationalitySchema = v.InferOutput<typeof PlayerNationalitySchema>

export const PlayerRoleSlugSchema = v.string()

export type PlayerRoleSlugSchema = v.InferOutput<typeof PlayerRoleSlugSchema>

export const PlayerSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type PlayerSlugSchema = v.InferOutput<typeof PlayerSlugSchema>

export const BasePlayerSchema = v.pipe(
  v.strictObject({
    birth_year: v.pipe(v.nullable(PlayerBirthYearSchema), v.metadata({ deprecated: false })),
    birthday: v.pipe(v.nullable(PlayerBirthdaySchema), v.metadata({ deprecated: false })),
    first_name: v.pipe(v.nullable(PlayerFirstNameSchema), v.metadata({ deprecated: false })),
    hometown: v.pipe(v.nullable(PlayerHometownSchema), v.metadata({ deprecated: false })),
    id: PlayerIDSchema,
    image_url: v.pipe(v.nullable(PlayerImageURLSchema), v.metadata({ deprecated: false })),
    last_name: v.pipe(v.nullable(PlayerLastNameSchema), v.metadata({ deprecated: false })),
    name: PlayerNameSchema,
    nationality: v.pipe(v.nullable(PlayerNationalitySchema), v.metadata({ deprecated: false })),
    role: v.pipe(v.nullable(PlayerRoleSlugSchema), v.metadata({ deprecated: false })),
    slug: v.pipe(v.nullable(PlayerSlugSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BasePlayerSchema = v.InferOutput<typeof BasePlayerSchema>

export const TeamAcronymSchema = v.string()

export type TeamAcronymSchema = v.InferOutput<typeof TeamAcronymSchema>

export const TeamImageURLSchema = v.pipe(v.string(), v.url())

export type TeamImageURLSchema = v.InferOutput<typeof TeamImageURLSchema>

export const TeamLocationSchema = v.pipe(
  v.string(),
  v.description("The team's organization location"),
)

export type TeamLocationSchema = v.InferOutput<typeof TeamLocationSchema>

export const TeamModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type TeamModifiedAtSchema = v.InferOutput<typeof TeamModifiedAtSchema>

export const TeamNameSchema = v.string()

export type TeamNameSchema = v.InferOutput<typeof TeamNameSchema>

export const TeamSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type TeamSlugSchema = v.InferOutput<typeof TeamSlugSchema>

export const BaseTeamSchema = v.pipe(
  v.strictObject({
    acronym: v.pipe(v.nullable(TeamAcronymSchema), v.metadata({ deprecated: false })),
    id: TeamIDSchema,
    image_url: v.pipe(v.nullable(TeamImageURLSchema), v.metadata({ deprecated: false })),
    location: v.pipe(v.nullable(TeamLocationSchema), v.metadata({ deprecated: false })),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    slug: v.pipe(v.nullable(TeamSlugSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BaseTeamSchema = v.InferOutput<typeof BaseTeamSchema>

export const BaseOpponentSchema = v.union([BasePlayerSchema, BaseTeamSchema])

export type BaseOpponentSchema = v.InferOutput<typeof BaseOpponentSchema>

export const OpponentSchema = v.pipe(
  v.strictObject({ opponent: BaseOpponentSchema, type: OpponentTypeSchema }),
  v.metadata({ deprecated: false }),
)

export type OpponentSchema = v.InferOutput<typeof OpponentSchema>

export const OpponentsSchema = v.array(OpponentSchema)

export type OpponentsSchema = v.InferOutput<typeof OpponentsSchema>

export const MatchOriginalScheduledAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchOriginalScheduledAtSchema = v.InferOutput<typeof MatchOriginalScheduledAtSchema>

export const MatchIsRescheduledSchema = v.pipe(
  v.boolean(),
  v.description('Whether match has been rescheduled'),
)

export type MatchIsRescheduledSchema = v.InferOutput<typeof MatchIsRescheduledSchema>

export const MatchScoreSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MatchScoreSchema = v.InferOutput<typeof MatchScoreSchema>

export const MatchTeamResultSchema = v.pipe(
  v.strictObject({ score: MatchScoreSchema, team_id: TeamIDSchema }),
  v.metadata({ deprecated: false }),
)

export type MatchTeamResultSchema = v.InferOutput<typeof MatchTeamResultSchema>

export const MatchPlayerResultSchema = v.pipe(
  v.strictObject({ player_id: PlayerIDSchema, score: MatchScoreSchema }),
  v.metadata({ deprecated: false }),
)

export type MatchPlayerResultSchema = v.InferOutput<typeof MatchPlayerResultSchema>

export const MatchResultSchema = v.union([MatchTeamResultSchema, MatchPlayerResultSchema])

export type MatchResultSchema = v.InferOutput<typeof MatchResultSchema>

export const MatchResultsSchema = v.array(MatchResultSchema)

export type MatchResultsSchema = v.InferOutput<typeof MatchResultsSchema>

export const MatchScheduledAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MatchScheduledAtSchema = v.InferOutput<typeof MatchScheduledAtSchema>

export const MatchSlugSchema = v.pipe(v.string(), v.regex(/^[ a-zA-Z0-9_-]+$/), v.minCodePoints(1))

export type MatchSlugSchema = v.InferOutput<typeof MatchSlugSchema>

export const MatchStatusSchema = v.picklist([
  'canceled',
  'finished',
  'not_started',
  'postponed',
  'running',
])

export type MatchStatusSchema = v.InferOutput<typeof MatchStatusSchema>

export const MatchEmbedLiveVideoURLSchema = v.pipe(v.string(), v.url())

export type MatchEmbedLiveVideoURLSchema = v.InferOutput<typeof MatchEmbedLiveVideoURLSchema>

export const MatchLiveVideoRawURLSchema = v.pipe(v.string(), v.url())

export type MatchLiveVideoRawURLSchema = v.InferOutput<typeof MatchLiveVideoRawURLSchema>

export const MatchLocalizedStreamSchema = v.pipe(
  v.strictObject({
    embed_url: v.pipe(v.nullable(MatchEmbedLiveVideoURLSchema), v.metadata({ deprecated: false })),
    raw_url: v.pipe(v.nullable(MatchLiveVideoRawURLSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type MatchLocalizedStreamSchema = v.InferOutput<typeof MatchLocalizedStreamSchema>

export const MatchLocalizedStreamsSchema = v.pipe(
  v.strictObject({
    english: MatchLocalizedStreamSchema,
    official: MatchLocalizedStreamSchema,
    russian: MatchLocalizedStreamSchema,
  }),
  v.metadata({ deprecated: true }),
)

export type MatchLocalizedStreamsSchema = v.InferOutput<typeof MatchLocalizedStreamsSchema>

export const StreamEmbedURLSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URL to embed in an iframe.'),
)

export type StreamEmbedURLSchema = v.InferOutput<typeof StreamEmbedURLSchema>

export const StreamLanguageSchema = v.pipe(
  v.picklist([
    'aa',
    'ab',
    'ae',
    'af',
    'ak',
    'am',
    'an',
    'ar',
    'as',
    'av',
    'ay',
    'az',
    'ba',
    'be',
    'bg',
    'bh',
    'bi',
    'bm',
    'bn',
    'bo',
    'br',
    'bs',
    'ca',
    'ce',
    'ch',
    'co',
    'cr',
    'cs',
    'cu',
    'cv',
    'cy',
    'da',
    'de',
    'dv',
    'dz',
    'ee',
    'el',
    'en',
    'eo',
    'es',
    'et',
    'eu',
    'fa',
    'ff',
    'fi',
    'fj',
    'fo',
    'fr',
    'fy',
    'ga',
    'gd',
    'gl',
    'gn',
    'gu',
    'gv',
    'ha',
    'he',
    'hi',
    'ho',
    'hr',
    'ht',
    'hu',
    'hy',
    'hz',
    'ia',
    'id',
    'ie',
    'ig',
    'ii',
    'ik',
    'io',
    'is',
    'it',
    'iu',
    'ja',
    'jv',
    'ka',
    'kg',
    'ki',
    'kj',
    'kk',
    'kl',
    'km',
    'kn',
    'ko',
    'kr',
    'ks',
    'ku',
    'kv',
    'kw',
    'ky',
    'la',
    'lb',
    'lg',
    'li',
    'ln',
    'lo',
    'lt',
    'lu',
    'lv',
    'mg',
    'mh',
    'mi',
    'mk',
    'ml',
    'mn',
    'mr',
    'ms',
    'mt',
    'my',
    'na',
    'nb',
    'nd',
    'ne',
    'ng',
    'nl',
    'nn',
    'no',
    'nr',
    'nv',
    'ny',
    'oc',
    'oj',
    'om',
    'or',
    'os',
    'pa',
    'pi',
    'pl',
    'ps',
    'pt',
    'qu',
    'rm',
    'rn',
    'ro',
    'ru',
    'rw',
    'sa',
    'sc',
    'sd',
    'se',
    'sg',
    'si',
    'sk',
    'sl',
    'sm',
    'sn',
    'so',
    'sq',
    'sr',
    'ss',
    'st',
    'su',
    'sv',
    'sw',
    'ta',
    'te',
    'tg',
    'th',
    'ti',
    'tk',
    'tl',
    'tn',
    'to',
    'tr',
    'ts',
    'tt',
    'tw',
    'ty',
    'ug',
    'uk',
    'ur',
    'uz',
    've',
    'vi',
    'vo',
    'wa',
    'wo',
    'xh',
    'yi',
    'yo',
    'za',
    'zh',
    'zu',
  ]),
  v.description('Language alpha-2 code according to ISO 649-1 standard.'),
)

export type StreamLanguageSchema = v.InferOutput<typeof StreamLanguageSchema>

export const StreamIsMainSchema = v.pipe(
  v.boolean(),
  v.description('Whether it is the main stream. Main stream is always official.'),
)

export type StreamIsMainSchema = v.InferOutput<typeof StreamIsMainSchema>

export const StreamIsOfficialSchema = v.pipe(
  v.boolean(),
  v.description('Whether it is an official broadcast.'),
)

export type StreamIsOfficialSchema = v.InferOutput<typeof StreamIsOfficialSchema>

export const StreamURLSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URL to the stream on host website.'),
)

export type StreamURLSchema = v.InferOutput<typeof StreamURLSchema>

export const StreamSchema = v.pipe(
  v.strictObject({
    embed_url: v.pipe(v.nullable(StreamEmbedURLSchema), v.metadata({ deprecated: false })),
    language: StreamLanguageSchema,
    main: StreamIsMainSchema,
    official: StreamIsOfficialSchema,
    raw_url: StreamURLSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type StreamSchema = v.InferOutput<typeof StreamSchema>

export const StreamsListSchema = v.array(StreamSchema)

export type StreamsListSchema = v.InferOutput<typeof StreamsListSchema>

export const TournamentBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type TournamentBeginAtSchema = v.InferOutput<typeof TournamentBeginAtSchema>

export const TournamentEndAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type TournamentEndAtSchema = v.InferOutput<typeof TournamentEndAtSchema>

export const TournamentLiveSupportedSchema = v.pipe(
  v.boolean(),
  v.description('Whether live is supported'),
)

export type TournamentLiveSupportedSchema = v.InferOutput<typeof TournamentLiveSupportedSchema>

export const TournamentModifiedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type TournamentModifiedAtSchema = v.InferOutput<typeof TournamentModifiedAtSchema>

export const TournamentNameSchema = v.string()

export type TournamentNameSchema = v.InferOutput<typeof TournamentNameSchema>

export const TournamentPrizepoolSchema = v.string()

export type TournamentPrizepoolSchema = v.InferOutput<typeof TournamentPrizepoolSchema>

export const TournamentSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type TournamentSlugSchema = v.InferOutput<typeof TournamentSlugSchema>

export const BaseTournamentSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(TournamentBeginAtSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(TournamentEndAtSchema), v.metadata({ deprecated: false })),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: v.pipe(v.nullable(TournamentPrizepoolSchema), v.metadata({ deprecated: false })),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BaseTournamentSchema = v.InferOutput<typeof BaseTournamentSchema>

export const CurrentVideogameSchema = v.union([
  v.custom<{ id: 1; name: 'LoL'; slug: 'league-of-legends' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 1 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'LoL' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'league-of-legends',
  ),
  v.custom<{ id: 3; name: 'CS:GO'; slug: 'cs-go' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 3 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'CS:GO' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'cs-go',
  ),
  v.custom<{ id: 4; name: 'Dota 2'; slug: 'dota-2' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 4 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Dota 2' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'dota-2',
  ),
  v.custom<{ id: 14; name: 'Overwatch'; slug: 'ow' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 14 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Overwatch' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'ow',
  ),
  v.custom<{ id: 20; name: 'PUBG'; slug: 'pubg' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 20 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'PUBG' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'pubg',
  ),
  v.custom<{ id: 22; name: 'Rocket League'; slug: 'rl' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 22 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Rocket League' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'rl',
  ),
  v.custom<{ id: 23; name: 'Call of Duty'; slug: 'cod-mw' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 23 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Call of Duty' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'cod-mw',
  ),
  v.custom<{ id: 24; name: 'Rainbow 6 Siege'; slug: 'r6-siege' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 24 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Rainbow 6 Siege' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'r6-siege',
  ),
  v.custom<{ id: 25; name: 'FIFA'; slug: 'fifa' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 25 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'FIFA' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'fifa',
  ),
  v.custom<{ id: 26; name: 'Valorant'; slug: 'valorant' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 26 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Valorant' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'valorant',
  ),
])

export type CurrentVideogameSchema = v.InferOutput<typeof CurrentVideogameSchema>

export const VideogameVersionIsCurrentSchema = v.pipe(
  v.boolean(),
  v.description('Whether this videogame version is current'),
)

export type VideogameVersionIsCurrentSchema = v.InferOutput<typeof VideogameVersionIsCurrentSchema>

export const ShortVideogameVersionSchema = v.pipe(
  v.strictObject({ current: VideogameVersionIsCurrentSchema, name: VideogameVersionSchema }),
  v.metadata({ deprecated: false }),
)

export type ShortVideogameVersionSchema = v.InferOutput<typeof ShortVideogameVersionSchema>

export const MatchSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(MatchBeginAtSchema), v.metadata({ deprecated: false })),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: v.pipe(v.nullable(MatchEndAtSchema), v.metadata({ deprecated: false })),
    forfeit: MatchIsForfeitSchema,
    game_advantage: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    games: GamesSchema,
    id: MatchIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: v.pipe(
      v.nullable(MatchEmbedLiveVideoURLDeprecatedSchema),
      v.metadata({ deprecated: true }),
    ),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: v.pipe(
      v.nullable(MatchOfficialStreamURLSchema),
      v.metadata({ deprecated: true }),
    ),
    opponents: OpponentsSchema,
    original_scheduled_at: v.pipe(
      v.nullable(MatchOriginalScheduledAtSchema),
      v.metadata({ deprecated: false }),
    ),
    rescheduled: v.pipe(v.nullable(MatchIsRescheduledSchema), v.metadata({ deprecated: false })),
    results: MatchResultsSchema,
    scheduled_at: v.pipe(v.nullable(MatchScheduledAtSchema), v.metadata({ deprecated: false })),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: v.pipe(v.nullable(MatchSlugSchema), v.metadata({ deprecated: false })),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: v.pipe(
      v.nullable(ShortVideogameVersionSchema),
      v.metadata({ deprecated: false }),
    ),
    winner: v.pipe(v.nullable(BaseOpponentSchema), v.metadata({ deprecated: false })),
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type MatchSchema = v.InferOutput<typeof MatchSchema>

export const IncidentOfTypeMatchSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: MatchSchema,
    type: v.literal('match'),
  }),
  v.description('An added or changed match'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypeMatchSchema = v.InferOutput<typeof IncidentOfTypeMatchSchema>

export const PlayerSchema = v.pipe(
  v.strictObject({
    birth_year: v.optional(
      v.pipe(v.nullable(PlayerBirthYearSchema), v.metadata({ deprecated: false })),
    ),
    birthday: v.optional(
      v.pipe(v.nullable(PlayerBirthdaySchema), v.metadata({ deprecated: false })),
    ),
    current_team: v.pipe(v.nullable(BaseTeamSchema), v.metadata({ deprecated: false })),
    current_videogame: v.pipe(
      v.nullable(CurrentVideogameSchema),
      v.metadata({ deprecated: false }),
    ),
    first_name: v.pipe(v.nullable(PlayerFirstNameSchema), v.metadata({ deprecated: false })),
    hometown: v.pipe(v.nullable(PlayerHometownSchema), v.metadata({ deprecated: false })),
    id: PlayerIDSchema,
    image_url: v.pipe(v.nullable(PlayerImageURLSchema), v.metadata({ deprecated: false })),
    last_name: v.pipe(v.nullable(PlayerLastNameSchema), v.metadata({ deprecated: false })),
    name: PlayerNameSchema,
    nationality: v.pipe(v.nullable(PlayerNationalitySchema), v.metadata({ deprecated: false })),
    role: v.pipe(v.nullable(PlayerRoleSlugSchema), v.metadata({ deprecated: false })),
    slug: v.pipe(v.nullable(PlayerSlugSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type PlayerSchema = v.InferOutput<typeof PlayerSchema>

export const IncidentOfTypePlayerSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: PlayerSchema,
    type: v.literal('player'),
  }),
  v.description('An added or changed player'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypePlayerSchema = v.InferOutput<typeof IncidentOfTypePlayerSchema>

export const BaseTournamentsSchema = v.array(BaseTournamentSchema)

export type BaseTournamentsSchema = v.InferOutput<typeof BaseTournamentsSchema>

export const VideogameTitleIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type VideogameTitleIDSchema = v.InferOutput<typeof VideogameTitleIDSchema>

export const VideogameTitleNameSchema = v.string()

export type VideogameTitleNameSchema = v.InferOutput<typeof VideogameTitleNameSchema>

export const VideogameIDSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(3),
    v.literal(4),
    v.literal(14),
    v.literal(20),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(26),
  ]),
  v.description('A videogame ID'),
)

export type VideogameIDSchema = v.InferOutput<typeof VideogameIDSchema>

export const VideogameTitleSchema = v.pipe(
  v.strictObject({
    id: VideogameTitleIDSchema,
    name: VideogameTitleNameSchema,
    videogame_id: VideogameIDSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameTitleSchema = v.InferOutput<typeof VideogameTitleSchema>

export const SerieSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(SerieBeginAtSchema), v.metadata({ deprecated: false })),
    description: v.pipe(v.nullable(SerieDescriptionSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(SerieEndAtSchema), v.metadata({ deprecated: false })),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: v.pipe(v.nullable(SerieNameSchema), v.metadata({ deprecated: false })),
    season: v.pipe(v.nullable(SerieSeasonSchema), v.metadata({ deprecated: false })),
    slug: SerieSlugSchema,
    tier: v.pipe(v.nullable(SerieTierSchema), v.metadata({ deprecated: false })),
    tournaments: BaseTournamentsSchema,
    videogame: CurrentVideogameSchema,
    videogame_title: v.pipe(v.nullable(VideogameTitleSchema), v.metadata({ deprecated: false })),
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
    year: SerieYearSchema,
  }),
  v.description('A serie, an occurrence of a league event'),
  v.metadata({ deprecated: false }),
)

export type SerieSchema = v.InferOutput<typeof SerieSchema>

export const IncidentOfTypeSerieSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: SerieSchema,
    type: v.literal('serie'),
  }),
  v.description('An added or changed serie'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypeSerieSchema = v.InferOutput<typeof IncidentOfTypeSerieSchema>

export const BasePlayersSchema = v.array(BasePlayerSchema)

export type BasePlayersSchema = v.InferOutput<typeof BasePlayersSchema>

export const TeamSchema = v.pipe(
  v.strictObject({
    acronym: v.pipe(v.nullable(TeamAcronymSchema), v.metadata({ deprecated: false })),
    current_videogame: v.pipe(
      v.nullable(CurrentVideogameSchema),
      v.metadata({ deprecated: false }),
    ),
    id: TeamIDSchema,
    image_url: v.pipe(v.nullable(TeamImageURLSchema), v.metadata({ deprecated: false })),
    location: v.pipe(v.nullable(TeamLocationSchema), v.metadata({ deprecated: false })),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    players: BasePlayersSchema,
    slug: v.pipe(v.nullable(TeamSlugSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type TeamSchema = v.InferOutput<typeof TeamSchema>

export const IncidentOfTypeTeamSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TeamSchema,
    type: v.literal('team'),
  }),
  v.description('An added or changed team'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypeTeamSchema = v.InferOutput<typeof IncidentOfTypeTeamSchema>

export const TournamentRosterItemSchema = v.pipe(
  v.strictObject({ players: BasePlayersSchema, team: BaseTeamSchema }),
  v.metadata({ deprecated: false }),
)

export type TournamentRosterItemSchema = v.InferOutput<typeof TournamentRosterItemSchema>

export const TournamentRosterItemsSchema = v.array(TournamentRosterItemSchema)

export type TournamentRosterItemsSchema = v.InferOutput<typeof TournamentRosterItemsSchema>

export const BaseMatchSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(MatchBeginAtSchema), v.metadata({ deprecated: false })),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: v.pipe(v.nullable(MatchEndAtSchema), v.metadata({ deprecated: false })),
    forfeit: MatchIsForfeitSchema,
    game_advantage: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: v.pipe(
      v.nullable(MatchEmbedLiveVideoURLDeprecatedSchema),
      v.metadata({ deprecated: true }),
    ),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: v.pipe(
      v.nullable(MatchOfficialStreamURLSchema),
      v.metadata({ deprecated: true }),
    ),
    original_scheduled_at: v.pipe(
      v.nullable(MatchOriginalScheduledAtSchema),
      v.metadata({ deprecated: false }),
    ),
    rescheduled: v.pipe(v.nullable(MatchIsRescheduledSchema), v.metadata({ deprecated: false })),
    scheduled_at: v.pipe(v.nullable(MatchScheduledAtSchema), v.metadata({ deprecated: false })),
    slug: v.pipe(v.nullable(MatchSlugSchema), v.metadata({ deprecated: false })),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BaseMatchSchema = v.InferOutput<typeof BaseMatchSchema>

export const BaseMatchesSchema = v.array(BaseMatchSchema)

export type BaseMatchesSchema = v.InferOutput<typeof BaseMatchesSchema>

export const BaseTeamsSchema = v.array(BaseTeamSchema)

export type BaseTeamsSchema = v.InferOutput<typeof BaseTeamsSchema>

export const TournamentSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(TournamentBeginAtSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(TournamentEndAtSchema), v.metadata({ deprecated: false })),
    expected_roster: TournamentRosterItemsSchema,
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: v.pipe(v.nullable(TournamentPrizepoolSchema), v.metadata({ deprecated: false })),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type TournamentSchema = v.InferOutput<typeof TournamentSchema>

export const IncidentOfTypeTournamentSchema = v.pipe(
  v.strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TournamentSchema,
    type: v.literal('tournament'),
  }),
  v.description('An added or changed tournament'),
  v.metadata({ deprecated: false }),
)

export type IncidentOfTypeTournamentSchema = v.InferOutput<typeof IncidentOfTypeTournamentSchema>

export const NonDeletionIncidentSchema = v.union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
])

export type NonDeletionIncidentSchema = v.InferOutput<typeof NonDeletionIncidentSchema>

export const AdditionIncidentsSchema = v.array(NonDeletionIncidentSchema)

export type AdditionIncidentsSchema = v.InferOutput<typeof AdditionIncidentsSchema>

export const BettingBaseTournamentSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(TournamentBeginAtSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(TournamentEndAtSchema), v.metadata({ deprecated: false })),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: v.pipe(v.nullable(TournamentPrizepoolSchema), v.metadata({ deprecated: false })),
    slug: TournamentSlugSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingBaseTournamentSchema = v.InferOutput<typeof BettingBaseTournamentSchema>

export const CSGOOutcomeSchema = v.picklist([
  'defused',
  'eliminated',
  'exploded',
  'planted_eliminated',
  'timeout',
])

export type CSGOOutcomeSchema = v.InferOutput<typeof CSGOOutcomeSchema>

export const CSGORoundIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CSGORoundIDSchema = v.InferOutput<typeof CSGORoundIDSchema>

export const CSGOIsTerroristSchema = v.pipe(
  v.boolean(),
  v.description('For Counter Strike: Global Offensive: whether team is on T side'),
)

export type CSGOIsTerroristSchema = v.InferOutput<typeof CSGOIsTerroristSchema>

export const CSGOIsRoundWinnerSchema = v.pipe(
  v.boolean(),
  v.description('For Counter Strike: Global Offensive: whether team has won the round'),
)

export type CSGOIsRoundWinnerSchema = v.InferOutput<typeof CSGOIsRoundWinnerSchema>

export const BettingCSGOGameRoundTeamSchema = v.pipe(
  v.strictObject({
    outcome: CSGOOutcomeSchema,
    round: CSGORoundIDSchema,
    team_id: TeamIDSchema,
    terrorist: CSGOIsTerroristSchema,
    winner: CSGOIsRoundWinnerSchema,
  }),
  v.description("Team's data for a Round"),
  v.metadata({ deprecated: false }),
)

export type BettingCSGOGameRoundTeamSchema = v.InferOutput<typeof BettingCSGOGameRoundTeamSchema>

export const BettingCSGOGameRoundTeamsSchema = v.array(BettingCSGOGameRoundTeamSchema)

export type BettingCSGOGameRoundTeamsSchema = v.InferOutput<typeof BettingCSGOGameRoundTeamsSchema>

export const BettingGameRoundTeamsSchema = v.union([BettingCSGOGameRoundTeamsSchema])

export type BettingGameRoundTeamsSchema = v.InferOutput<typeof BettingGameRoundTeamsSchema>

export const CSGOMapIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CSGOMapIDSchema = v.InferOutput<typeof CSGOMapIDSchema>

export const CSGOMapImageURLSchema = v.pipe(v.string(), v.url())

export type CSGOMapImageURLSchema = v.InferOutput<typeof CSGOMapImageURLSchema>

export const CSGOMapNameSchema = v.string()

export type CSGOMapNameSchema = v.InferOutput<typeof CSGOMapNameSchema>

export const CSGOMapSchema = v.pipe(
  v.strictObject({
    id: CSGOMapIDSchema,
    image_url: v.pipe(v.nullable(CSGOMapImageURLSchema), v.metadata({ deprecated: false })),
    name: CSGOMapNameSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type CSGOMapSchema = v.InferOutput<typeof CSGOMapSchema>

export const CSGONumberOfRoundsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('For Counter Strike: Global Offensive: number of rounds for a game'),
)

export type CSGONumberOfRoundsSchema = v.InferOutput<typeof CSGONumberOfRoundsSchema>

export const BettingCSGOGameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_round_teams: v.pipe(
      v.nullable(BettingGameRoundTeamsSchema),
      v.metadata({ deprecated: false }),
    ),
    id: CSGOGameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    map: v.pipe(v.nullable(CSGOMapSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    number_of_rounds: v.pipe(
      v.nullable(CSGONumberOfRoundsSchema),
      v.metadata({ deprecated: false }),
    ),
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingCSGOGameSchema = v.InferOutput<typeof BettingCSGOGameSchema>

export const BettingDota2GameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: Dota2GameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingDota2GameSchema = v.InferOutput<typeof BettingDota2GameSchema>

export const LoLBaronKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLBaronKillsSchema = v.InferOutput<typeof LoLBaronKillsSchema>

export const LoLTeamColorSchema = v.picklist(['blue', 'red'])

export type LoLTeamColorSchema = v.InferOutput<typeof LoLTeamColorSchema>

export const LoLDragonKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLDragonKillsSchema = v.InferOutput<typeof LoLDragonKillsSchema>

export const LoLTeamGotFirstBaronSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first baron Nashor'),
)

export type LoLTeamGotFirstBaronSchema = v.InferOutput<typeof LoLTeamGotFirstBaronSchema>

export const LoLTeamGotFirstBloodSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first blood'),
)

export type LoLTeamGotFirstBloodSchema = v.InferOutput<typeof LoLTeamGotFirstBloodSchema>

export const LoLTeamGotFirstDragonSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first dragon'),
)

export type LoLTeamGotFirstDragonSchema = v.InferOutput<typeof LoLTeamGotFirstDragonSchema>

export const LoLTeamGotFirstHeraldSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first herald'),
)

export type LoLTeamGotFirstHeraldSchema = v.InferOutput<typeof LoLTeamGotFirstHeraldSchema>

export const LoLTeamGotFirstInhibitorSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first inhibitor'),
)

export type LoLTeamGotFirstInhibitorSchema = v.InferOutput<typeof LoLTeamGotFirstInhibitorSchema>

export const LoLTeamGotFirstTowerSchema = v.pipe(
  v.boolean(),
  v.description('For League-of-Legends: whether team got first tower'),
)

export type LoLTeamGotFirstTowerSchema = v.InferOutput<typeof LoLTeamGotFirstTowerSchema>

export const LoLGoldSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLGoldSchema = v.InferOutput<typeof LoLGoldSchema>

export const LoLHeraldKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLHeraldKillsSchema = v.InferOutput<typeof LoLHeraldKillsSchema>

export const LoLInhibitorKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLInhibitorKillsSchema = v.InferOutput<typeof LoLInhibitorKillsSchema>

export const LoLTeamKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLTeamKillsSchema = v.InferOutput<typeof LoLTeamKillsSchema>

export const LoLTowerKillsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LoLTowerKillsSchema = v.InferOutput<typeof LoLTowerKillsSchema>

export const BettingLoLGameTeamSchema = v.pipe(
  v.strictObject({
    baron_kills: v.pipe(v.nullable(LoLBaronKillsSchema), v.metadata({ deprecated: false })),
    color: LoLTeamColorSchema,
    dragon_kills: v.pipe(v.nullable(LoLDragonKillsSchema), v.metadata({ deprecated: false })),
    first_baron: v.pipe(v.nullable(LoLTeamGotFirstBaronSchema), v.metadata({ deprecated: false })),
    first_blood: v.pipe(v.nullable(LoLTeamGotFirstBloodSchema), v.metadata({ deprecated: false })),
    first_dragon: v.pipe(
      v.nullable(LoLTeamGotFirstDragonSchema),
      v.metadata({ deprecated: false }),
    ),
    first_herald: v.pipe(
      v.nullable(LoLTeamGotFirstHeraldSchema),
      v.metadata({ deprecated: false }),
    ),
    first_inhibitor: v.pipe(
      v.nullable(LoLTeamGotFirstInhibitorSchema),
      v.metadata({ deprecated: false }),
    ),
    first_tower: v.pipe(v.nullable(LoLTeamGotFirstTowerSchema), v.metadata({ deprecated: false })),
    gold_earned: v.pipe(v.nullable(LoLGoldSchema), v.metadata({ deprecated: false })),
    herald_kill: v.pipe(v.nullable(LoLHeraldKillsSchema), v.metadata({ deprecated: false })),
    inhibitor_kills: v.pipe(v.nullable(LoLInhibitorKillsSchema), v.metadata({ deprecated: false })),
    team_id: TeamIDSchema,
    team_kills: v.pipe(v.nullable(LoLTeamKillsSchema), v.metadata({ deprecated: false })),
    tower_kills: v.pipe(v.nullable(LoLTowerKillsSchema), v.metadata({ deprecated: false })),
  }),
  v.description("Team's data for a Game"),
  v.metadata({ deprecated: false }),
)

export type BettingLoLGameTeamSchema = v.InferOutput<typeof BettingLoLGameTeamSchema>

export const BettingLoLGameTeamsSchema = v.array(BettingLoLGameTeamSchema)

export type BettingLoLGameTeamsSchema = v.InferOutput<typeof BettingLoLGameTeamsSchema>

export const BettingGameTeamsSchema = v.union([BettingLoLGameTeamsSchema])

export type BettingGameTeamsSchema = v.InferOutput<typeof BettingGameTeamsSchema>

export const BettingLoLGameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_teams: v.pipe(v.nullable(BettingGameTeamsSchema), v.metadata({ deprecated: false })),
    id: LoLGameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingLoLGameSchema = v.InferOutput<typeof BettingLoLGameSchema>

export const BettingOwGameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: OwGameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingOwGameSchema = v.InferOutput<typeof BettingOwGameSchema>

export const BettingPUBGGameSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(GameBeginAtSchema), v.metadata({ deprecated: false })),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: v.pipe(v.nullable(GameEndAtSchema), v.metadata({ deprecated: false })),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: PUBGGameIDSchema,
    length: v.pipe(v.nullable(GameLengthSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: v.pipe(v.nullable(GameVideoUrlSchema), v.metadata({ deprecated: false })),
    winner: GameWinnerSchema,
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingPUBGGameSchema = v.InferOutput<typeof BettingPUBGGameSchema>

export const BettingGameSchema = v.union([
  BettingCSGOGameSchema,
  BettingDota2GameSchema,
  BettingLoLGameSchema,
  BettingOwGameSchema,
  BettingPUBGGameSchema,
])

export type BettingGameSchema = v.InferOutput<typeof BettingGameSchema>

export const BettingGamesSchema = v.array(BettingGameSchema)

export type BettingGamesSchema = v.InferOutput<typeof BettingGamesSchema>

export const BlueprintIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type BlueprintIDSchema = v.InferOutput<typeof BlueprintIDSchema>

export const BlueprintNameSchema = v.string()

export type BlueprintNameSchema = v.InferOutput<typeof BlueprintNameSchema>

export const BettingGroupSchema = v.pipe(
  v.strictObject({ id: BlueprintIDSchema, name: BlueprintNameSchema }),
  v.metadata({ deprecated: true }),
)

export type BettingGroupSchema = v.InferOutput<typeof BettingGroupSchema>

export const LeagueVideogameFortniteSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(21),
    name: v.literal('Fortnite'),
    slug: v.literal('fortnite'),
  }),
  v.metadata({ deprecated: false }),
)

export type LeagueVideogameFortniteSchema = v.InferOutput<typeof LeagueVideogameFortniteSchema>

export const BettingLeagueVideogameSchema = v.union([
  LeagueVideogameLoLSchema,
  LeagueVideogameCSGOSchema,
  LeagueVideogameDota2Schema,
  LeagueVideogameOverwatchSchema,
  LeagueVideogamePUBGSchema,
  LeagueVideogameFortniteSchema,
  LeagueVideogameRocketLeagueSchema,
  LeagueVideogameCodmwSchema,
  LeagueVideogameR6siegeSchema,
  LeagueVideogameFifaSchema,
  LeagueVideogameValorantSchema,
])

export type BettingLeagueVideogameSchema = v.InferOutput<typeof BettingLeagueVideogameSchema>

export const BettingLeagueSchema = v.pipe(
  v.strictObject({
    id: LeagueIDSchema,
    image_url: v.pipe(v.nullable(LeagueImageURLSchema), v.metadata({ deprecated: false })),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: v.pipe(v.nullable(LeagueURLSchema), v.metadata({ deprecated: false })),
    videogame: BettingLeagueVideogameSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type BettingLeagueSchema = v.InferOutput<typeof BettingLeagueSchema>

export const BettingLeaguesSchema = v.array(BettingLeagueSchema)

export type BettingLeaguesSchema = v.InferOutput<typeof BettingLeaguesSchema>

export const BlueprintSchema = v.pipe(
  v.strictObject({ id: BlueprintIDSchema, name: BlueprintNameSchema }),
  v.metadata({ deprecated: false }),
)

export type BlueprintSchema = v.InferOutput<typeof BlueprintSchema>

export const MatchBookableSchema = v.pipe(v.boolean(), v.description('Whether match can be booked'))

export type MatchBookableSchema = v.InferOutput<typeof MatchBookableSchema>

export const MatchBookedSchema = v.pipe(v.boolean(), v.description('Whether match has been booked'))

export type MatchBookedSchema = v.InferOutput<typeof MatchBookedSchema>

export const MatchLiveAvailableSchema = v.pipe(
  v.boolean(),
  v.description('Whether live is available'),
)

export type MatchLiveAvailableSchema = v.InferOutput<typeof MatchLiveAvailableSchema>

export const MarketsCreatedSchema = v.pipe(
  v.boolean(),
  v.description('Whether markets has been created'),
)

export type MarketsCreatedSchema = v.InferOutput<typeof MarketsCreatedSchema>

export const MarketsUpdatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type MarketsUpdatedAtSchema = v.InferOutput<typeof MarketsUpdatedAtSchema>

export const MatchPandaScoreReviewedSchema = v.pipe(
  v.boolean(),
  v.description('Whether PandaScore reviewed the match'),
)

export type MatchPandaScoreReviewedSchema = v.InferOutput<typeof MatchPandaScoreReviewedSchema>

export const MatchSettledSchema = v.pipe(
  v.boolean(),
  v.description('Whether match has been settled'),
)

export type MatchSettledSchema = v.InferOutput<typeof MatchSettledSchema>

export const BettingMetadataSchema = v.pipe(
  v.strictObject({
    betting_group: v.pipe(v.nullable(BettingGroupSchema), v.metadata({ deprecated: false })),
    blueprint: v.pipe(v.nullable(BlueprintSchema), v.metadata({ deprecated: false })),
    bookable: MatchBookableSchema,
    booked: MatchBookedSchema,
    live_available: MatchLiveAvailableSchema,
    markets_created: MarketsCreatedSchema,
    markets_updated_at: MarketsUpdatedAtSchema,
    pandascore_reviewed: MatchPandaScoreReviewedSchema,
    settled: MatchSettledSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type BettingMetadataSchema = v.InferOutput<typeof BettingMetadataSchema>

export const BettingSerieSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(SerieBeginAtSchema), v.metadata({ deprecated: false })),
    description: v.pipe(v.nullable(SerieDescriptionSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(SerieEndAtSchema), v.metadata({ deprecated: false })),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    league_image_url: v.pipe(v.nullable(LeagueImageURLSchema), v.metadata({ deprecated: false })),
    league_name: LeagueNameSchema,
    modified_at: SerieModifiedAtSchema,
    name: v.pipe(v.nullable(SerieNameSchema), v.metadata({ deprecated: false })),
    season: v.pipe(v.nullable(SerieSeasonSchema), v.metadata({ deprecated: false })),
    slug: SerieSlugSchema,
    tier: v.pipe(v.nullable(SerieTierSchema), v.metadata({ deprecated: false })),
    videogame: CurrentVideogameSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
    year: SerieYearSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type BettingSerieSchema = v.InferOutput<typeof BettingSerieSchema>

export const BettingMatchStatusSchema = v.picklist([
  'canceled',
  'finished',
  'live',
  'not_booked',
  'pending',
  'postponed',
  'pre_match',
  'settled',
])

export type BettingMatchStatusSchema = v.InferOutput<typeof BettingMatchStatusSchema>

export const BettingMatchSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(MatchBeginAtSchema), v.metadata({ deprecated: false })),
    betting_metadata: BettingMetadataSchema,
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: v.pipe(v.nullable(MatchEndAtSchema), v.metadata({ deprecated: false })),
    forfeit: MatchIsForfeitSchema,
    game_advantage: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    games: BettingGamesSchema,
    id: MatchIDSchema,
    league: v.pipe(v.nullable(BettingLeagueSchema), v.metadata({ deprecated: false })),
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: v.pipe(
      v.nullable(MatchEmbedLiveVideoURLDeprecatedSchema),
      v.metadata({ deprecated: true }),
    ),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: v.pipe(
      v.nullable(MatchOfficialStreamURLSchema),
      v.metadata({ deprecated: true }),
    ),
    opponents: OpponentsSchema,
    original_scheduled_at: v.pipe(
      v.nullable(MatchOriginalScheduledAtSchema),
      v.metadata({ deprecated: false }),
    ),
    rescheduled: v.pipe(v.nullable(MatchIsRescheduledSchema), v.metadata({ deprecated: false })),
    results: MatchResultsSchema,
    scheduled_at: v.pipe(v.nullable(MatchScheduledAtSchema), v.metadata({ deprecated: false })),
    serie: v.pipe(v.nullable(BettingSerieSchema), v.metadata({ deprecated: false })),
    serie_id: SerieIDSchema,
    slug: v.pipe(v.nullable(MatchSlugSchema), v.metadata({ deprecated: false })),
    status: BettingMatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BettingBaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: v.pipe(
      v.nullable(ShortVideogameVersionSchema),
      v.metadata({ deprecated: false }),
    ),
    winner: v.pipe(v.nullable(BaseOpponentSchema), v.metadata({ deprecated: false })),
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingMatchSchema = v.InferOutput<typeof BettingMatchSchema>

export const BettingMatchesSchema = v.array(BettingMatchSchema)

export type BettingMatchesSchema = v.InferOutput<typeof BettingMatchesSchema>

export const MarketIDSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type MarketIDSchema = v.InferOutput<typeof MarketIDSchema>

export const MarketLineSchema = v.string()

export type MarketLineSchema = v.InferOutput<typeof MarketLineSchema>

export const MarketMarginSchema = v.pipe(v.number(), v.minValue(0))

export type MarketMarginSchema = v.InferOutput<typeof MarketMarginSchema>

export const MarketNameSchema = v.string()

export type MarketNameSchema = v.InferOutput<typeof MarketNameSchema>

export const SelectionLineSchema = v.string()

export type SelectionLineSchema = v.InferOutput<typeof SelectionLineSchema>

export const SelectionNameSchema = v.string()

export type SelectionNameSchema = v.InferOutput<typeof SelectionNameSchema>

export const SelectionPositionSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type SelectionPositionSchema = v.InferOutput<typeof SelectionPositionSchema>

export const SelectionProbabilitySchema = v.pipe(v.number(), v.minValue(0), v.maxValue(1))

export type SelectionProbabilitySchema = v.InferOutput<typeof SelectionProbabilitySchema>

export const SelectionProbabilityWithMarginSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(1))

export type SelectionProbabilityWithMarginSchema = v.InferOutput<
  typeof SelectionProbabilityWithMarginSchema
>

export const SelectionResultSchema = v.picklist(['lose', 'void', 'win'])

export type SelectionResultSchema = v.InferOutput<typeof SelectionResultSchema>

export const SelectionTemplateSchema = v.string()

export type SelectionTemplateSchema = v.InferOutput<typeof SelectionTemplateSchema>

export const MarketSelectionSchema = v.pipe(
  v.strictObject({
    line: v.pipe(v.nullable(SelectionLineSchema), v.metadata({ deprecated: false })),
    name: SelectionNameSchema,
    participant_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    participant_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
    position: SelectionPositionSchema,
    probability: SelectionProbabilitySchema,
    probability_with_margin: SelectionProbabilityWithMarginSchema,
    result: v.pipe(v.nullable(SelectionResultSchema), v.metadata({ deprecated: false })),
    template: SelectionTemplateSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type MarketSelectionSchema = v.InferOutput<typeof MarketSelectionSchema>

export const MarketSelectionsSchema = v.array(MarketSelectionSchema)

export type MarketSelectionsSchema = v.InferOutput<typeof MarketSelectionsSchema>

export const MarketStatusSchema = v.picklist(['deactivated', 'new', 'settled', 'suspended'])

export type MarketStatusSchema = v.InferOutput<typeof MarketStatusSchema>

export const MarketTemplateSchema = v.string()

export type MarketTemplateSchema = v.InferOutput<typeof MarketTemplateSchema>

export const MarketSchema = v.pipe(
  v.strictObject({
    id: MarketIDSchema,
    line: v.pipe(v.nullable(MarketLineSchema), v.metadata({ deprecated: false })),
    margin: MarketMarginSchema,
    name: MarketNameSchema,
    participant_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    participant_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
    selections: MarketSelectionsSchema,
    status: MarketStatusSchema,
    template: MarketTemplateSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type MarketSchema = v.InferOutput<typeof MarketSchema>

export const MarketsSchema = v.array(MarketSchema)

export type MarketsSchema = v.InferOutput<typeof MarketsSchema>

export const MatchMarketGameSchema = v.pipe(
  v.strictObject({ id: GameIDSchema, markets: MarketsSchema }),
  v.metadata({ deprecated: false }),
)

export type MatchMarketGameSchema = v.InferOutput<typeof MatchMarketGameSchema>

export const MatchMarketGamesSchema = v.array(MatchMarketGameSchema)

export type MatchMarketGamesSchema = v.InferOutput<typeof MatchMarketGamesSchema>

export const MatchMarketsSchema = v.pipe(
  v.strictObject({ games: MatchMarketGamesSchema, id: MatchIDSchema, markets: MarketsSchema }),
  v.metadata({ deprecated: false }),
)

export type MatchMarketsSchema = v.InferOutput<typeof MatchMarketsSchema>

export const BettingMatchesMarketsSchema = v.array(MatchMarketsSchema)

export type BettingMatchesMarketsSchema = v.InferOutput<typeof BettingMatchesMarketsSchema>

export const BettingSeriesSchema = v.array(BettingSerieSchema)

export type BettingSeriesSchema = v.InferOutput<typeof BettingSeriesSchema>

export const BettingTournamentSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(TournamentBeginAtSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(TournamentEndAtSchema), v.metadata({ deprecated: false })),
    id: TournamentIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: v.pipe(v.nullable(TournamentPrizepoolSchema), v.metadata({ deprecated: false })),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    videogame: CurrentVideogameSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BettingTournamentSchema = v.InferOutput<typeof BettingTournamentSchema>

export const BettingTournamentsSchema = v.array(BettingTournamentSchema)

export type BettingTournamentsSchema = v.InferOutput<typeof BettingTournamentsSchema>

export const PreviousMatchTypeSchema = v.picklist(['loser', 'winner'])

export type PreviousMatchTypeSchema = v.InferOutput<typeof PreviousMatchTypeSchema>

export const PreviousMatchSchema = v.pipe(
  v.strictObject({ match_id: MatchIDSchema, type: PreviousMatchTypeSchema }),
  v.metadata({ deprecated: false }),
)

export type PreviousMatchSchema = v.InferOutput<typeof PreviousMatchSchema>

export const PreviousMatchesSchema = v.array(PreviousMatchSchema)

export type PreviousMatchesSchema = v.InferOutput<typeof PreviousMatchesSchema>

export const BracketSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(MatchBeginAtSchema), v.metadata({ deprecated: false })),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: v.pipe(v.nullable(MatchEndAtSchema), v.metadata({ deprecated: false })),
    forfeit: MatchIsForfeitSchema,
    game_advantage: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    games: GamesSchema,
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: v.pipe(
      v.nullable(MatchEmbedLiveVideoURLDeprecatedSchema),
      v.metadata({ deprecated: true }),
    ),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: v.pipe(
      v.nullable(MatchOfficialStreamURLSchema),
      v.metadata({ deprecated: true }),
    ),
    opponents: OpponentsSchema,
    original_scheduled_at: v.pipe(
      v.nullable(MatchOriginalScheduledAtSchema),
      v.metadata({ deprecated: false }),
    ),
    previous_matches: PreviousMatchesSchema,
    scheduled_at: v.pipe(v.nullable(MatchScheduledAtSchema), v.metadata({ deprecated: false })),
    slug: v.pipe(v.nullable(MatchSlugSchema), v.metadata({ deprecated: false })),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type BracketSchema = v.InferOutput<typeof BracketSchema>

export const StandingRankSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StandingRankSchema = v.InferOutput<typeof StandingRankSchema>

export const BracketStandingSchema = v.pipe(
  v.strictObject({ last_match: BaseMatchSchema, rank: StandingRankSchema, team: BaseTeamSchema }),
  v.metadata({ deprecated: false }),
)

export type BracketStandingSchema = v.InferOutput<typeof BracketStandingSchema>

export const BracketsSchema = v.array(BracketSchema)

export type BracketsSchema = v.InferOutput<typeof BracketsSchema>

export const CSGOWeaponIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CSGOWeaponIDSchema = v.InferOutput<typeof CSGOWeaponIDSchema>

export const CSGOWeaponSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type CSGOWeaponSlugSchema = v.InferOutput<typeof CSGOWeaponSlugSchema>

export const CSGOWeaponIDOrSlugSchema = v.pipe(
  v.union([CSGOWeaponIDSchema, CSGOWeaponSlugSchema]),
  v.description('For Counter Strike: Global Offensive: a weapon ID or slug'),
)

export type CSGOWeaponIDOrSlugSchema = v.InferOutput<typeof CSGOWeaponIDOrSlugSchema>

export const DeletionIncidentChangeTypeSchema = v.literal('deletion')

export type DeletionIncidentChangeTypeSchema = v.InferOutput<
  typeof DeletionIncidentChangeTypeSchema
>

export const IncidentDeletedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type IncidentDeletedAtSchema = v.InferOutput<typeof IncidentDeletedAtSchema>

export const IncidentDeletionReasonReplacedSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^Replaced by (serie|tournament) [0-9]+$/)),
  v.description('The entity has been replaced with another one of another type.'),
)

export type IncidentDeletionReasonReplacedSchema = v.InferOutput<
  typeof IncidentDeletionReasonReplacedSchema
>

export const IncidentDeletionReasonMergedSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^Merged with [0-9]+$/)),
  v.description('The entity has been merged with another one of the same type.'),
)

export type IncidentDeletionReasonMergedSchema = v.InferOutput<
  typeof IncidentDeletionReasonMergedSchema
>

export const IncidentDeletionReasonDeletedSchema = v.pipe(
  v.literal('Model deleted'),
  v.description('The entity no longer exists.'),
)

export type IncidentDeletionReasonDeletedSchema = v.InferOutput<
  typeof IncidentDeletionReasonDeletedSchema
>

export const IncidentDeletionReasonSchema = v.union([
  IncidentDeletionReasonReplacedSchema,
  IncidentDeletionReasonMergedSchema,
  IncidentDeletionReasonDeletedSchema,
])

export type IncidentDeletionReasonSchema = v.InferOutput<typeof IncidentDeletionReasonSchema>

export const DeletionObjectSchema = v.pipe(
  v.strictObject({
    deleted_at: IncidentDeletedAtSchema,
    reason: IncidentDeletionReasonSchema,
    videogame_id: VideogameIDSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type DeletionObjectSchema = v.InferOutput<typeof DeletionObjectSchema>

export const IncidentTypeSchema = v.picklist([
  'league',
  'match',
  'player',
  'serie',
  'team',
  'tournament',
])

export type IncidentTypeSchema = v.InferOutput<typeof IncidentTypeSchema>

export const DeletionIncidentSchema = v.pipe(
  v.strictObject({
    change_type: DeletionIncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: DeletionObjectSchema,
    type: IncidentTypeSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type DeletionIncidentSchema = v.InferOutput<typeof DeletionIncidentSchema>

export const IncidentSchema = v.union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
  DeletionIncidentSchema,
])

export type IncidentSchema = v.InferOutput<typeof IncidentSchema>

export const ChangeIncidentsSchema = v.array(IncidentSchema)

export type ChangeIncidentsSchema = v.InferOutput<typeof ChangeIncidentsSchema>

export const DeletionIncidentsSchema = v.array(DeletionIncidentSchema)

export type DeletionIncidentsSchema = v.InferOutput<typeof DeletionIncidentsSchema>

export const Dota2AbilityIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Dota2AbilityIDSchema = v.InferOutput<typeof Dota2AbilityIDSchema>

export const Dota2AbilitySlugSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9_-]+$/),
  v.minCodePoints(1),
)

export type Dota2AbilitySlugSchema = v.InferOutput<typeof Dota2AbilitySlugSchema>

export const Dota2AbilityIDOrSlugSchema = v.pipe(
  v.union([Dota2AbilityIDSchema, Dota2AbilitySlugSchema]),
  v.description('For Dota 2: an ability ID or slug'),
)

export type Dota2AbilityIDOrSlugSchema = v.InferOutput<typeof Dota2AbilityIDOrSlugSchema>

export const Dota2HeroIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Dota2HeroIDSchema = v.InferOutput<typeof Dota2HeroIDSchema>

export const Dota2HeroSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type Dota2HeroSlugSchema = v.InferOutput<typeof Dota2HeroSlugSchema>

export const Dota2HeroIDOrSlugSchema = v.pipe(
  v.union([Dota2HeroIDSchema, Dota2HeroSlugSchema]),
  v.description('For Dota 2: a hero ID or slug'),
)

export type Dota2HeroIDOrSlugSchema = v.InferOutput<typeof Dota2HeroIDOrSlugSchema>

export const Dota2ItemIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Dota2ItemIDSchema = v.InferOutput<typeof Dota2ItemIDSchema>

export const Dota2ItemSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type Dota2ItemSlugSchema = v.InferOutput<typeof Dota2ItemSlugSchema>

export const Dota2ItemIDOrSlugSchema = v.pipe(
  v.union([Dota2ItemIDSchema, Dota2ItemSlugSchema]),
  v.description('For Dota 2: an item ID or slug'),
)

export type Dota2ItemIDOrSlugSchema = v.InferOutput<typeof Dota2ItemIDOrSlugSchema>

export const EsportLoLSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(1),
    name: v.literal('LoL'),
    series: BettingSeriesSchema,
    slug: v.literal('league-of-legends'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportLoLSchema = v.InferOutput<typeof EsportLoLSchema>

export const EsportCSGOSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(3),
    name: v.literal('CS:GO'),
    series: BettingSeriesSchema,
    slug: v.literal('cs-go'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportCSGOSchema = v.InferOutput<typeof EsportCSGOSchema>

export const EsportDota2Schema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(4),
    name: v.literal('Dota 2'),
    series: BettingSeriesSchema,
    slug: v.literal('dota-2'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportDota2Schema = v.InferOutput<typeof EsportDota2Schema>

export const EsportOverwatchSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(14),
    name: v.literal('Overwatch'),
    series: BettingSeriesSchema,
    slug: v.literal('ow'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportOverwatchSchema = v.InferOutput<typeof EsportOverwatchSchema>

export const EsportPUBGSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(20),
    name: v.literal('PUBG'),
    series: BettingSeriesSchema,
    slug: v.literal('pubg'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportPUBGSchema = v.InferOutput<typeof EsportPUBGSchema>

export const EsportFortniteSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(21),
    name: v.literal('Fortnite'),
    series: BettingSeriesSchema,
    slug: v.literal('fortnite'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportFortniteSchema = v.InferOutput<typeof EsportFortniteSchema>

export const EsportRocketLeagueSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(22),
    name: v.literal('Rocket League'),
    series: BettingSeriesSchema,
    slug: v.literal('rl'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportRocketLeagueSchema = v.InferOutput<typeof EsportRocketLeagueSchema>

export const EsportCodmwSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(23),
    name: v.literal('Call of Duty'),
    series: BettingSeriesSchema,
    slug: v.literal('cod-mw'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportCodmwSchema = v.InferOutput<typeof EsportCodmwSchema>

export const EsportR6siegeSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(24),
    name: v.literal('Rainbow 6 Siege'),
    series: BettingSeriesSchema,
    slug: v.literal('r6-siege'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportR6siegeSchema = v.InferOutput<typeof EsportR6siegeSchema>

export const EsportFifaSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(25),
    name: v.literal('FIFA'),
    series: BettingSeriesSchema,
    slug: v.literal('fifa'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportFifaSchema = v.InferOutput<typeof EsportFifaSchema>

export const EsportValorantSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(26),
    name: v.literal('Valorant'),
    series: BettingSeriesSchema,
    slug: v.literal('valorant'),
  }),
  v.metadata({ deprecated: false }),
)

export type EsportValorantSchema = v.InferOutput<typeof EsportValorantSchema>

export const EsportSchema = v.union([
  EsportLoLSchema,
  EsportCSGOSchema,
  EsportDota2Schema,
  EsportOverwatchSchema,
  EsportPUBGSchema,
  EsportFortniteSchema,
  EsportRocketLeagueSchema,
  EsportCodmwSchema,
  EsportR6siegeSchema,
  EsportFifaSchema,
  EsportValorantSchema,
])

export type EsportSchema = v.InferOutput<typeof EsportSchema>

export const EsportsSchema = v.array(EsportSchema)

export type EsportsSchema = v.InferOutput<typeof EsportsSchema>

export const EventBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type EventBeginAtSchema = v.InferOutput<typeof EventBeginAtSchema>

export const EventEndAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type EventEndAtSchema = v.InferOutput<typeof EventEndAtSchema>

export const EventIDSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ deprecated: true }),
)

export type EventIDSchema = v.InferOutput<typeof EventIDSchema>

export const EventIsActiveSchema = v.pipe(v.boolean(), v.description('Whether event is active'))

export type EventIsActiveSchema = v.InferOutput<typeof EventIsActiveSchema>

export const EventStreamURLSchema = v.pipe(v.string(), v.url())

export type EventStreamURLSchema = v.InferOutput<typeof EventStreamURLSchema>

export const StandingLossesSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StandingLossesSchema = v.InferOutput<typeof StandingLossesSchema>

export const StandingTiesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description('Only present if ties occured during the tournament'),
)

export type StandingTiesSchema = v.InferOutput<typeof StandingTiesSchema>

export const MatchCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MatchCountSchema = v.InferOutput<typeof MatchCountSchema>

export const GroupStandingSchema = v.pipe(
  v.strictObject({
    losses: StandingLossesSchema,
    rank: StandingRankSchema,
    team: BaseTeamSchema,
    ties: v.optional(StandingTiesSchema),
    total: MatchCountSchema,
    wins: MatchCountSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type GroupStandingSchema = v.InferOutput<typeof GroupStandingSchema>

export const IncidentsSchema = v.array(IncidentSchema)

export type IncidentsSchema = v.InferOutput<typeof IncidentsSchema>

export const LeagueIDOrSlugSchema = v.pipe(
  v.union([LeagueIDSchema, LeagueSlugSchema]),
  v.description('A league ID or slug'),
)

export type LeagueIDOrSlugSchema = v.InferOutput<typeof LeagueIDOrSlugSchema>

export const LeaguesSchema = v.array(LeagueSchema)

export type LeaguesSchema = v.InferOutput<typeof LeaguesSchema>

export const LiveBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type LiveBeginAtSchema = v.InferOutput<typeof LiveBeginAtSchema>

export const LiveExpectedBeginAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  v.minCodePoints(1),
)

export type LiveExpectedBeginAtSchema = v.InferOutput<typeof LiveExpectedBeginAtSchema>

export const LiveLastActiveSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('Timestamp in milliseconds (since January 1, 1970 00:00:00 UTC)'),
)

export type LiveLastActiveSchema = v.InferOutput<typeof LiveLastActiveSchema>

export const LiveIsOpenSchema = v.pipe(v.boolean(), v.description('Whether live is open'))

export type LiveIsOpenSchema = v.InferOutput<typeof LiveIsOpenSchema>

export const LiveTypeSchema = v.picklist(['events', 'frames'])

export type LiveTypeSchema = v.InferOutput<typeof LiveTypeSchema>

export const LiveUrlSchema = v.pipe(v.string(), v.url())

export type LiveUrlSchema = v.InferOutput<typeof LiveUrlSchema>

export const LiveEndpointSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(LiveBeginAtSchema), v.metadata({ deprecated: false })),
    expected_begin_at: v.pipe(
      v.nullable(LiveExpectedBeginAtSchema),
      v.metadata({ deprecated: false }),
    ),
    last_active: v.pipe(v.nullable(LiveLastActiveSchema), v.metadata({ deprecated: false })),
    match_id: MatchIDSchema,
    open: LiveIsOpenSchema,
    type: LiveTypeSchema,
    url: LiveUrlSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type LiveEndpointSchema = v.InferOutput<typeof LiveEndpointSchema>

export const LiveEndpointsSchema = v.array(LiveEndpointSchema)

export type LiveEndpointsSchema = v.InferOutput<typeof LiveEndpointsSchema>

export const VideogameSlugSchema = v.pipe(
  v.picklist([
    'cod-mw',
    'cs-go',
    'dota-2',
    'fifa',
    'league-of-legends',
    'ow',
    'pubg',
    'r6-siege',
    'rl',
    'valorant',
  ]),
  v.description('A videogame slug'),
)

export type VideogameSlugSchema = v.InferOutput<typeof VideogameSlugSchema>

export const LiveEventSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(EventBeginAtSchema), v.metadata({ deprecated: true })),
    end_at: v.pipe(v.nullable(EventEndAtSchema), v.metadata({ deprecated: true })),
    game: VideogameSlugSchema,
    id: EventIDSchema,
    is_active: EventIsActiveSchema,
    stream_url: v.pipe(v.nullable(EventStreamURLSchema), v.metadata({ deprecated: false })),
    tournament_id: TournamentIDSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type LiveEventSchema = v.InferOutput<typeof LiveEventSchema>

export const LiveSchema = v.pipe(
  v.strictObject({
    endpoints: LiveEndpointsSchema,
    event: v.pipe(v.nullable(LiveEventSchema), v.metadata({ deprecated: true })),
    match: MatchSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type LiveSchema = v.InferOutput<typeof LiveSchema>

export const LivesSchema = v.array(LiveSchema)

export type LivesSchema = v.InferOutput<typeof LivesSchema>

export const LoLChampionIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLChampionIDSchema = v.InferOutput<typeof LoLChampionIDSchema>

export const LoLItemIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLItemIDSchema = v.InferOutput<typeof LoLItemIDSchema>

export const LoLMasteryIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLMasteryIDSchema = v.InferOutput<typeof LoLMasteryIDSchema>

export const LoLRuneIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLRuneIDSchema = v.InferOutput<typeof LoLRuneIDSchema>

export const LoLSpellIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLSpellIDSchema = v.InferOutput<typeof LoLSpellIDSchema>

export const LoLVersionNameSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LoLVersionNameSchema = v.InferOutput<typeof LoLVersionNameSchema>

export const MatchIDOrSlugSchema = v.pipe(
  v.union([MatchIDSchema, MatchSlugSchema]),
  v.description('A match ID or slug'),
)

export type MatchIDOrSlugSchema = v.InferOutput<typeof MatchIDOrSlugSchema>

export const MatchOpponentBasePlayerSchema = v.pipe(
  v.strictObject({
    birth_year: v.pipe(v.nullable(PlayerBirthYearSchema), v.metadata({ deprecated: false })),
    birthday: v.pipe(v.nullable(PlayerBirthdaySchema), v.metadata({ deprecated: false })),
    current_videogame: CurrentVideogameSchema,
    first_name: v.pipe(v.nullable(PlayerFirstNameSchema), v.metadata({ deprecated: false })),
    hometown: v.pipe(v.nullable(PlayerHometownSchema), v.metadata({ deprecated: false })),
    id: PlayerIDSchema,
    image_url: v.pipe(v.nullable(PlayerImageURLSchema), v.metadata({ deprecated: false })),
    last_name: v.pipe(v.nullable(PlayerLastNameSchema), v.metadata({ deprecated: false })),
    name: PlayerNameSchema,
    nationality: v.pipe(v.nullable(PlayerNationalitySchema), v.metadata({ deprecated: false })),
    role: v.pipe(v.nullable(PlayerRoleSlugSchema), v.metadata({ deprecated: false })),
    slug: v.pipe(v.nullable(PlayerSlugSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type MatchOpponentBasePlayerSchema = v.InferOutput<typeof MatchOpponentBasePlayerSchema>

export const MatchOpponentBasePlayersSchema = v.pipe(
  v.array(MatchOpponentBasePlayerSchema),
  v.description('A list of players'),
)

export type MatchOpponentBasePlayersSchema = v.InferOutput<typeof MatchOpponentBasePlayersSchema>

export const OpponentTypeTeamSchema = v.literal('Team')

export type OpponentTypeTeamSchema = v.InferOutput<typeof OpponentTypeTeamSchema>

export const TeamsSchema = v.pipe(v.array(TeamSchema), v.description('A list of teams'))

export type TeamsSchema = v.InferOutput<typeof TeamsSchema>

export const MatchTeamOpponentsObjectSchema = v.pipe(
  v.strictObject({ opponent_type: OpponentTypeTeamSchema, opponents: TeamsSchema }),
  v.metadata({ deprecated: false }),
)

export type MatchTeamOpponentsObjectSchema = v.InferOutput<typeof MatchTeamOpponentsObjectSchema>

export const OpponentTypePlayerSchema = v.literal('Player')

export type OpponentTypePlayerSchema = v.InferOutput<typeof OpponentTypePlayerSchema>

export const MatchPlayerOpponentsObjectSchema = v.pipe(
  v.strictObject({
    opponent_type: OpponentTypePlayerSchema,
    opponents: MatchOpponentBasePlayersSchema,
  }),
  v.metadata({ deprecated: false }),
)

export type MatchPlayerOpponentsObjectSchema = v.InferOutput<
  typeof MatchPlayerOpponentsObjectSchema
>

export const MatchOpponentsObjectSchema = v.union([
  MatchTeamOpponentsObjectSchema,
  MatchPlayerOpponentsObjectSchema,
])

export type MatchOpponentsObjectSchema = v.InferOutput<typeof MatchOpponentsObjectSchema>

export const MatchesSchema = v.array(MatchSchema)

export type MatchesSchema = v.InferOutput<typeof MatchesSchema>

export const OwHeroIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type OwHeroIDSchema = v.InferOutput<typeof OwHeroIDSchema>

export const OwHeroSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type OwHeroSlugSchema = v.InferOutput<typeof OwHeroSlugSchema>

export const OwHeroIDOrSlugSchema = v.pipe(
  v.union([OwHeroIDSchema, OwHeroSlugSchema]),
  v.description('For Overwatch: a hero ID or slug'),
)

export type OwHeroIDOrSlugSchema = v.InferOutput<typeof OwHeroIDOrSlugSchema>

export const OwMapIDSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type OwMapIDSchema = v.InferOutput<typeof OwMapIDSchema>

export const OwMapSlugSchema = v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.minCodePoints(1))

export type OwMapSlugSchema = v.InferOutput<typeof OwMapSlugSchema>

export const OwMapIDOrSlugSchema = v.pipe(
  v.union([OwMapIDSchema, OwMapSlugSchema]),
  v.description('For Overwatch: a map ID or slug'),
)

export type OwMapIDOrSlugSchema = v.InferOutput<typeof OwMapIDOrSlugSchema>

export const PlayerIDOrSlugSchema = v.pipe(
  v.union([PlayerIDSchema, PlayerSlugSchema]),
  v.description('A player ID or slug'),
)

export type PlayerIDOrSlugSchema = v.InferOutput<typeof PlayerIDOrSlugSchema>

export const PlayersSchema = v.array(PlayerSchema)

export type PlayersSchema = v.InferOutput<typeof PlayersSchema>

export const SerieIDOrSlugSchema = v.pipe(
  v.union([SerieIDSchema, SerieSlugSchema]),
  v.description('A serie ID or slug'),
)

export type SerieIDOrSlugSchema = v.InferOutput<typeof SerieIDOrSlugSchema>

export const SeriesSchema = v.array(SerieSchema)

export type SeriesSchema = v.InferOutput<typeof SeriesSchema>

export const ShortTournamentSchema = v.pipe(
  v.strictObject({
    begin_at: v.pipe(v.nullable(TournamentBeginAtSchema), v.metadata({ deprecated: false })),
    end_at: v.pipe(v.nullable(TournamentEndAtSchema), v.metadata({ deprecated: false })),
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: v.pipe(v.nullable(TournamentPrizepoolSchema), v.metadata({ deprecated: false })),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: v.pipe(v.nullable(OpponentIDSchema), v.metadata({ deprecated: false })),
    winner_type: v.pipe(v.nullable(OpponentTypeSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type ShortTournamentSchema = v.InferOutput<typeof ShortTournamentSchema>

export const ShortTournamentsSchema = v.array(ShortTournamentSchema)

export type ShortTournamentsSchema = v.InferOutput<typeof ShortTournamentsSchema>

export const ShortVideogameVersionsSchema = v.array(ShortVideogameVersionSchema)

export type ShortVideogameVersionsSchema = v.InferOutput<typeof ShortVideogameVersionsSchema>

export const StandingSchema = v.union([BracketStandingSchema, GroupStandingSchema])

export type StandingSchema = v.InferOutput<typeof StandingSchema>

export const StandingsSchema = v.array(StandingSchema)

export type StandingsSchema = v.InferOutput<typeof StandingsSchema>

export const TeamIDOrSlugSchema = v.pipe(
  v.union([TeamIDSchema, TeamSlugSchema]),
  v.description('A team ID or slug'),
)

export type TeamIDOrSlugSchema = v.InferOutput<typeof TeamIDOrSlugSchema>

export const TournamentIDOrSlugSchema = v.pipe(
  v.union([TournamentIDSchema, TournamentSlugSchema]),
  v.description('A tournament ID or slug'),
)

export type TournamentIDOrSlugSchema = v.InferOutput<typeof TournamentIDOrSlugSchema>

export const TournamentPlayerRostersSchema = v.pipe(
  v.strictObject({ rosters: PlayersSchema, type: OpponentTypePlayerSchema }),
  v.description('Rosters for a tournament with player participants'),
  v.metadata({ deprecated: false }),
)

export type TournamentPlayerRostersSchema = v.InferOutput<typeof TournamentPlayerRostersSchema>

export const TournamentTeamRostersSchema = v.pipe(
  v.strictObject({ rosters: TeamsSchema, type: OpponentTypeTeamSchema }),
  v.description('Rosters for a tournament with team participants'),
  v.metadata({ deprecated: false }),
)

export type TournamentTeamRostersSchema = v.InferOutput<typeof TournamentTeamRostersSchema>

export const TournamentRostersSchema = v.union([
  TournamentTeamRostersSchema,
  TournamentPlayerRostersSchema,
])

export type TournamentRostersSchema = v.InferOutput<typeof TournamentRostersSchema>

export const VideogameLeagueSchema = v.pipe(
  v.strictObject({
    id: LeagueIDSchema,
    image_url: v.pipe(v.nullable(LeagueImageURLSchema), v.metadata({ deprecated: false })),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: v.pipe(v.nullable(LeagueURLSchema), v.metadata({ deprecated: false })),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameLeagueSchema = v.InferOutput<typeof VideogameLeagueSchema>

export const VideogameLeaguesSchema = v.array(VideogameLeagueSchema)

export type VideogameLeaguesSchema = v.InferOutput<typeof VideogameLeaguesSchema>

export const VideogameLoLSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(1),
    leagues: VideogameLeaguesSchema,
    name: v.literal('LoL'),
    slug: v.literal('league-of-legends'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameLoLSchema = v.InferOutput<typeof VideogameLoLSchema>

export const VideogameCSGOSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(3),
    leagues: VideogameLeaguesSchema,
    name: v.literal('CS:GO'),
    slug: v.literal('cs-go'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameCSGOSchema = v.InferOutput<typeof VideogameCSGOSchema>

export const VideogameDota2Schema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(4),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Dota 2'),
    slug: v.literal('dota-2'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameDota2Schema = v.InferOutput<typeof VideogameDota2Schema>

export const VideogameOverwatchSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(14),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Overwatch'),
    slug: v.literal('ow'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameOverwatchSchema = v.InferOutput<typeof VideogameOverwatchSchema>

export const VideogamePUBGSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(20),
    leagues: VideogameLeaguesSchema,
    name: v.literal('PUBG'),
    slug: v.literal('pubg'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogamePUBGSchema = v.InferOutput<typeof VideogamePUBGSchema>

export const VideogameRocketLeagueSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(22),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Rocket League'),
    slug: v.literal('rl'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameRocketLeagueSchema = v.InferOutput<typeof VideogameRocketLeagueSchema>

export const VideogameCodmwSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(23),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Call of Duty'),
    slug: v.literal('cod-mw'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameCodmwSchema = v.InferOutput<typeof VideogameCodmwSchema>

export const VideogameR6siegeSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(24),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Rainbow 6 Siege'),
    slug: v.literal('r6-siege'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameR6siegeSchema = v.InferOutput<typeof VideogameR6siegeSchema>

export const VideogameFifaSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(25),
    leagues: VideogameLeaguesSchema,
    name: v.literal('FIFA'),
    slug: v.literal('fifa'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameFifaSchema = v.InferOutput<typeof VideogameFifaSchema>

export const VideogameValorantSchema = v.pipe(
  v.strictObject({
    current_version: v.pipe(v.nullable(VideogameVersionSchema), v.metadata({ deprecated: false })),
    id: v.literal(26),
    leagues: VideogameLeaguesSchema,
    name: v.literal('Valorant'),
    slug: v.literal('valorant'),
  }),
  v.metadata({ deprecated: false }),
)

export type VideogameValorantSchema = v.InferOutput<typeof VideogameValorantSchema>

export const VideogameSchema = v.union([
  VideogameLoLSchema,
  VideogameCSGOSchema,
  VideogameDota2Schema,
  VideogameOverwatchSchema,
  VideogamePUBGSchema,
  VideogameRocketLeagueSchema,
  VideogameCodmwSchema,
  VideogameR6siegeSchema,
  VideogameFifaSchema,
  VideogameValorantSchema,
])

export type VideogameSchema = v.InferOutput<typeof VideogameSchema>

export const VideogameIDOrSlugSchema = v.pipe(
  v.union([VideogameIDSchema, VideogameSlugSchema]),
  v.description('A videogame ID or slug'),
)

export type VideogameIDOrSlugSchema = v.InferOutput<typeof VideogameIDOrSlugSchema>

export const VideogamesSchema = v.array(VideogameSchema)

export type VideogamesSchema = v.InferOutput<typeof VideogamesSchema>

export const FilterOverBracketsSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(MatchBeginAtSchema), v.minLength(1)),
      detailed_stats: MatchDetailedStatsSchema,
      draw: MatchIsDrawSchema,
      end_at: v.pipe(v.array(MatchEndAtSchema), v.minLength(1)),
      forfeit: MatchIsForfeitSchema,
      game_advantage: v.pipe(v.array(OpponentIDSchema), v.minLength(1)),
      id: v.pipe(v.array(MatchIDSchema), v.minLength(1)),
      live_embed_url: v.pipe(v.array(MatchEmbedLiveVideoURLDeprecatedSchema), v.minLength(1)),
      match_type: v.pipe(v.array(MatchTypeSchema), v.minLength(1)),
      modified_at: v.pipe(v.array(MatchModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(MatchNameSchema), v.minLength(1)),
      number_of_games: v.pipe(v.array(GameCountSchema), v.minLength(1)),
      official_stream_url: v.pipe(v.array(MatchOfficialStreamURLSchema), v.minLength(1)),
      original_scheduled_at: v.pipe(v.array(MatchOriginalScheduledAtSchema), v.minLength(1)),
      scheduled_at: v.pipe(v.array(MatchScheduledAtSchema), v.minLength(1)),
      slug: v.pipe(v.array(MatchSlugSchema), v.minLength(1)),
      status: v.pipe(v.array(MatchStatusSchema), v.minLength(1)),
      tournament_id: v.pipe(v.array(TournamentIDSchema), v.minLength(1)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverBracketsSchema = v.InferOutput<typeof FilterOverBracketsSchema>

export const FilterOverLeaguesSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.array(LeagueIDSchema), v.minLength(1)),
      modified_at: v.pipe(v.array(LeagueModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(LeagueNameSchema), v.minLength(1)),
      slug: v.pipe(v.array(LeagueSlugSchema), v.minLength(1)),
      url: v.pipe(v.array(LeagueURLSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverLeaguesSchema = v.InferOutput<typeof FilterOverLeaguesSchema>

export const FilterOverMatchesSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(MatchBeginAtSchema), v.minLength(1)),
      detailed_stats: MatchDetailedStatsSchema,
      draw: MatchIsDrawSchema,
      end_at: v.pipe(v.array(MatchEndAtSchema), v.minLength(1)),
      finished: v.boolean(),
      forfeit: MatchIsForfeitSchema,
      future: v.boolean(),
      id: v.pipe(v.array(MatchIDSchema), v.minLength(1)),
      league_id: v.pipe(v.array(LeagueIDSchema), v.minLength(1)),
      match_type: v.pipe(v.array(MatchTypeSchema), v.minLength(1)),
      modified_at: v.pipe(v.array(MatchModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(MatchNameSchema), v.minLength(1)),
      not_started: v.boolean(),
      number_of_games: v.pipe(v.array(GameCountSchema), v.minLength(1)),
      opponent_id: v.pipe(v.array(TeamIDOrSlugSchema), v.minLength(1)),
      past: v.boolean(),
      running: v.boolean(),
      scheduled_at: v.pipe(v.array(MatchScheduledAtSchema), v.minLength(1)),
      serie_id: v.pipe(v.array(SerieIDSchema), v.minLength(1)),
      slug: v.pipe(v.array(MatchSlugSchema), v.minLength(1)),
      status: v.pipe(v.array(MatchStatusSchema), v.minLength(1)),
      tournament_id: v.pipe(v.array(TournamentIDSchema), v.minLength(1)),
      unscheduled: v.boolean(),
      videogame: v.pipe(v.array(VideogameIDOrSlugSchema), v.minLength(1)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverMatchesSchema = v.InferOutput<typeof FilterOverMatchesSchema>

export const FilterOverPlayersSchema = v.pipe(
  v.partial(
    v.strictObject({
      birth_year: v.pipe(v.array(PlayerBirthYearSchema), v.minLength(1)),
      birthday: v.pipe(v.array(PlayerBirthdaySchema), v.minLength(1)),
      first_name: v.pipe(v.array(PlayerFirstNameSchema), v.minLength(1)),
      hometown: v.pipe(v.array(PlayerHometownSchema), v.minLength(1)),
      id: v.pipe(v.array(PlayerIDSchema), v.minLength(1)),
      last_name: v.pipe(v.array(PlayerLastNameSchema), v.minLength(1)),
      name: v.pipe(v.array(PlayerNameSchema), v.minLength(1)),
      nationality: v.pipe(v.array(PlayerNationalitySchema), v.minLength(1)),
      role: v.pipe(v.array(PlayerRoleSlugSchema), v.minLength(1)),
      slug: v.pipe(v.array(PlayerSlugSchema), v.minLength(1)),
      team_id: v.pipe(v.array(TeamIDSchema), v.minLength(1)),
      videogame_id: v.pipe(v.array(VideogameIDSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverPlayersSchema = v.InferOutput<typeof FilterOverPlayersSchema>

export const FilterOverSeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(SerieBeginAtSchema), v.minLength(1)),
      description: v.pipe(v.array(SerieDescriptionSchema), v.minLength(1)),
      end_at: v.pipe(v.array(SerieEndAtSchema), v.minLength(1)),
      id: v.pipe(v.array(SerieIDSchema), v.minLength(1)),
      league_id: v.pipe(v.array(LeagueIDSchema), v.minLength(1)),
      modified_at: v.pipe(v.array(SerieModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(SerieNameSchema), v.minLength(1)),
      season: v.pipe(v.array(SerieSeasonSchema), v.minLength(1)),
      slug: v.pipe(v.array(SerieSlugSchema), v.minLength(1)),
      tier: v.pipe(v.array(SerieTierSchema), v.minLength(1)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.minLength(1)),
      winner_type: v.pipe(v.array(OpponentTypeSchema), v.minLength(1)),
      year: v.pipe(v.array(SerieYearSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverSeriesSchema = v.InferOutput<typeof FilterOverSeriesSchema>

export const FilterOverShortTournamentsSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(TournamentBeginAtSchema), v.minLength(1)),
      end_at: v.pipe(v.array(TournamentEndAtSchema), v.minLength(1)),
      id: v.pipe(v.array(TournamentIDSchema), v.minLength(1)),
      live_supported: TournamentLiveSupportedSchema,
      modified_at: v.pipe(v.array(TournamentModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(TournamentNameSchema), v.minLength(1)),
      prizepool: v.pipe(v.array(TournamentPrizepoolSchema), v.minLength(1)),
      serie_id: v.pipe(v.array(SerieIDSchema), v.minLength(1)),
      slug: v.pipe(v.array(TournamentSlugSchema), v.minLength(1)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.minLength(1)),
      winner_type: v.pipe(v.array(OpponentTypeSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverShortTournamentsSchema = v.InferOutput<
  typeof FilterOverShortTournamentsSchema
>

export const FilterOverShortVideogameVersionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      current: VideogameVersionIsCurrentSchema,
      name: v.pipe(v.array(VideogameVersionSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverShortVideogameVersionsSchema = v.InferOutput<
  typeof FilterOverShortVideogameVersionsSchema
>

export const FilterOverTeamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      acronym: v.pipe(v.array(TeamAcronymSchema), v.minLength(1)),
      id: v.pipe(v.array(TeamIDSchema), v.minLength(1)),
      location: v.pipe(v.array(TeamLocationSchema), v.minLength(1)),
      modified_at: v.pipe(v.array(TeamModifiedAtSchema), v.minLength(1)),
      name: v.pipe(v.array(TeamNameSchema), v.minLength(1)),
      slug: v.pipe(v.array(TeamSlugSchema), v.minLength(1)),
      videogame_id: v.pipe(v.array(VideogameIDSchema), v.minLength(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type FilterOverTeamsSchema = v.InferOutput<typeof FilterOverTeamsSchema>

export const RangeOverBracketsSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(MatchBeginAtSchema), v.length(2)),
      detailed_stats: v.pipe(v.array(MatchDetailedStatsSchema), v.length(2)),
      draw: v.pipe(v.array(MatchIsDrawSchema), v.length(2)),
      end_at: v.pipe(v.array(MatchEndAtSchema), v.length(2)),
      forfeit: v.pipe(v.array(MatchIsForfeitSchema), v.length(2)),
      game_advantage: v.pipe(v.array(OpponentIDSchema), v.length(2)),
      id: v.pipe(v.array(MatchIDSchema), v.length(2)),
      live_embed_url: v.pipe(v.array(MatchEmbedLiveVideoURLDeprecatedSchema), v.length(2)),
      match_type: v.pipe(v.array(MatchTypeSchema), v.length(2)),
      modified_at: v.pipe(v.array(MatchModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(MatchNameSchema), v.length(2)),
      number_of_games: v.pipe(v.array(GameCountSchema), v.length(2)),
      official_stream_url: v.pipe(v.array(MatchOfficialStreamURLSchema), v.length(2)),
      original_scheduled_at: v.pipe(v.array(MatchOriginalScheduledAtSchema), v.length(2)),
      scheduled_at: v.pipe(v.array(MatchScheduledAtSchema), v.length(2)),
      slug: v.pipe(v.array(MatchSlugSchema), v.length(2)),
      status: v.pipe(v.array(MatchStatusSchema), v.length(2)),
      tournament_id: v.pipe(v.array(TournamentIDSchema), v.length(2)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverBracketsSchema = v.InferOutput<typeof RangeOverBracketsSchema>

export const RangeOverLeaguesSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.array(LeagueIDSchema), v.length(2)),
      modified_at: v.pipe(v.array(LeagueModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(LeagueNameSchema), v.length(2)),
      slug: v.pipe(v.array(LeagueSlugSchema), v.length(2)),
      url: v.pipe(v.array(LeagueURLSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverLeaguesSchema = v.InferOutput<typeof RangeOverLeaguesSchema>

export const RangeOverMatchesSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(MatchBeginAtSchema), v.length(2)),
      detailed_stats: v.pipe(v.array(MatchDetailedStatsSchema), v.length(2)),
      draw: v.pipe(v.array(MatchIsDrawSchema), v.length(2)),
      end_at: v.pipe(v.array(MatchEndAtSchema), v.length(2)),
      forfeit: v.pipe(v.array(MatchIsForfeitSchema), v.length(2)),
      id: v.pipe(v.array(MatchIDSchema), v.length(2)),
      match_type: v.pipe(v.array(MatchTypeSchema), v.length(2)),
      modified_at: v.pipe(v.array(MatchModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(MatchNameSchema), v.length(2)),
      number_of_games: v.pipe(v.array(GameCountSchema), v.length(2)),
      scheduled_at: v.pipe(v.array(MatchScheduledAtSchema), v.length(2)),
      slug: v.pipe(v.array(MatchSlugSchema), v.length(2)),
      status: v.pipe(v.array(MatchStatusSchema), v.length(2)),
      tournament_id: v.pipe(v.array(TournamentIDSchema), v.length(2)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverMatchesSchema = v.InferOutput<typeof RangeOverMatchesSchema>

export const RangeOverPlayersSchema = v.pipe(
  v.partial(
    v.strictObject({
      birth_year: v.pipe(v.array(PlayerBirthYearSchema), v.length(2)),
      birthday: v.pipe(v.array(PlayerBirthdaySchema), v.length(2)),
      first_name: v.pipe(v.array(PlayerFirstNameSchema), v.length(2)),
      hometown: v.pipe(v.array(PlayerHometownSchema), v.length(2)),
      id: v.pipe(v.array(PlayerIDSchema), v.length(2)),
      last_name: v.pipe(v.array(PlayerLastNameSchema), v.length(2)),
      name: v.pipe(v.array(PlayerNameSchema), v.length(2)),
      nationality: v.pipe(v.array(PlayerNationalitySchema), v.length(2)),
      role: v.pipe(v.array(PlayerRoleSlugSchema), v.length(2)),
      slug: v.pipe(v.array(PlayerSlugSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverPlayersSchema = v.InferOutput<typeof RangeOverPlayersSchema>

export const RangeOverSeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(SerieBeginAtSchema), v.length(2)),
      description: v.pipe(v.array(SerieDescriptionSchema), v.length(2)),
      end_at: v.pipe(v.array(SerieEndAtSchema), v.length(2)),
      id: v.pipe(v.array(SerieIDSchema), v.length(2)),
      league_id: v.pipe(v.array(LeagueIDSchema), v.length(2)),
      modified_at: v.pipe(v.array(SerieModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(SerieNameSchema), v.length(2)),
      season: v.pipe(v.array(SerieSeasonSchema), v.length(2)),
      slug: v.pipe(v.array(SerieSlugSchema), v.length(2)),
      tier: v.pipe(v.array(SerieTierSchema), v.length(2)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.length(2)),
      winner_type: v.pipe(v.array(OpponentTypeSchema), v.length(2)),
      year: v.pipe(v.array(SerieYearSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverSeriesSchema = v.InferOutput<typeof RangeOverSeriesSchema>

export const RangeOverShortTournamentsSchema = v.pipe(
  v.partial(
    v.strictObject({
      begin_at: v.pipe(v.array(TournamentBeginAtSchema), v.length(2)),
      end_at: v.pipe(v.array(TournamentEndAtSchema), v.length(2)),
      id: v.pipe(v.array(TournamentIDSchema), v.length(2)),
      modified_at: v.pipe(v.array(TournamentModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(TournamentNameSchema), v.length(2)),
      prizepool: v.pipe(v.array(TournamentPrizepoolSchema), v.length(2)),
      serie_id: v.pipe(v.array(SerieIDSchema), v.length(2)),
      slug: v.pipe(v.array(TournamentSlugSchema), v.length(2)),
      winner_id: v.pipe(v.array(OpponentIDSchema), v.length(2)),
      winner_type: v.pipe(v.array(OpponentTypeSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverShortTournamentsSchema = v.InferOutput<typeof RangeOverShortTournamentsSchema>

export const RangeOverShortVideogameVersionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      current: v.pipe(v.array(VideogameVersionIsCurrentSchema), v.length(2)),
      name: v.pipe(v.array(VideogameVersionSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverShortVideogameVersionsSchema = v.InferOutput<
  typeof RangeOverShortVideogameVersionsSchema
>

export const RangeOverTeamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      acronym: v.pipe(v.array(TeamAcronymSchema), v.length(2)),
      id: v.pipe(v.array(TeamIDSchema), v.length(2)),
      location: v.pipe(v.array(TeamLocationSchema), v.length(2)),
      modified_at: v.pipe(v.array(TeamModifiedAtSchema), v.length(2)),
      name: v.pipe(v.array(TeamNameSchema), v.length(2)),
      slug: v.pipe(v.array(TeamSlugSchema), v.length(2)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type RangeOverTeamsSchema = v.InferOutput<typeof RangeOverTeamsSchema>

export const SearchOverBracketsSchema = v.pipe(
  v.partial(
    v.strictObject({
      live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema,
      match_type: MatchTypeSchema,
      name: MatchNameSchema,
      official_stream_url: MatchOfficialStreamURLSchema,
      slug: MatchSlugSchema,
      status: MatchStatusSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverBracketsSchema = v.InferOutput<typeof SearchOverBracketsSchema>

export const SearchOverLeaguesSchema = v.pipe(
  v.partial(
    v.strictObject({ name: LeagueNameSchema, slug: LeagueSlugSchema, url: LeagueURLSchema }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverLeaguesSchema = v.InferOutput<typeof SearchOverLeaguesSchema>

export const SearchOverMatchesSchema = v.pipe(
  v.partial(
    v.strictObject({
      match_type: MatchTypeSchema,
      name: MatchNameSchema,
      slug: MatchSlugSchema,
      status: MatchStatusSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverMatchesSchema = v.InferOutput<typeof SearchOverMatchesSchema>

export const SearchOverPlayersSchema = v.pipe(
  v.partial(
    v.strictObject({
      birthday: PlayerBirthdaySchema,
      first_name: PlayerFirstNameSchema,
      hometown: PlayerHometownSchema,
      last_name: PlayerLastNameSchema,
      name: PlayerNameSchema,
      nationality: PlayerNationalitySchema,
      role: PlayerRoleSlugSchema,
      slug: PlayerSlugSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverPlayersSchema = v.InferOutput<typeof SearchOverPlayersSchema>

export const SearchOverSeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: SerieDescriptionSchema,
      name: SerieNameSchema,
      season: SerieSeasonSchema,
      slug: SerieSlugSchema,
      tier: SerieTierSchema,
      winner_type: OpponentTypeSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverSeriesSchema = v.InferOutput<typeof SearchOverSeriesSchema>

export const SearchOverShortTournamentsSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: TournamentNameSchema,
      prizepool: TournamentPrizepoolSchema,
      slug: TournamentSlugSchema,
      winner_type: OpponentTypeSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverShortTournamentsSchema = v.InferOutput<
  typeof SearchOverShortTournamentsSchema
>

export const SearchOverShortVideogameVersionsSchema = v.pipe(
  v.partial(v.strictObject({ name: VideogameVersionSchema })),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverShortVideogameVersionsSchema = v.InferOutput<
  typeof SearchOverShortVideogameVersionsSchema
>

export const SearchOverTeamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      acronym: TeamAcronymSchema,
      location: TeamLocationSchema,
      name: TeamNameSchema,
      slug: TeamSlugSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type SearchOverTeamsSchema = v.InferOutput<typeof SearchOverTeamsSchema>

export const SortOverBracketsSchema = v.pipe(
  v.array(
    v.picklist([
      'begin_at',
      '-begin_at',
      'detailed_stats',
      '-detailed_stats',
      'draw',
      '-draw',
      'end_at',
      '-end_at',
      'forfeit',
      '-forfeit',
      'game_advantage',
      '-game_advantage',
      'id',
      '-id',
      'live_embed_url',
      '-live_embed_url',
      'match_type',
      '-match_type',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'number_of_games',
      '-number_of_games',
      'official_stream_url',
      '-official_stream_url',
      'original_scheduled_at',
      '-original_scheduled_at',
      'scheduled_at',
      '-scheduled_at',
      'slug',
      '-slug',
      'status',
      '-status',
      'tournament_id',
      '-tournament_id',
      'winner_id',
      '-winner_id',
    ]),
  ),
  v.minLength(1),
)

export type SortOverBracketsSchema = v.InferOutput<typeof SortOverBracketsSchema>

export const SortOverLeaguesSchema = v.pipe(
  v.array(
    v.picklist([
      'id',
      '-id',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'slug',
      '-slug',
      'url',
      '-url',
    ]),
  ),
  v.minLength(1),
)

export type SortOverLeaguesSchema = v.InferOutput<typeof SortOverLeaguesSchema>

export const SortOverMatchesSchema = v.pipe(
  v.array(
    v.picklist([
      'begin_at',
      '-begin_at',
      'detailed_stats',
      '-detailed_stats',
      'draw',
      '-draw',
      'end_at',
      '-end_at',
      'forfeit',
      '-forfeit',
      'id',
      '-id',
      'match_type',
      '-match_type',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'number_of_games',
      '-number_of_games',
      'scheduled_at',
      '-scheduled_at',
      'slug',
      '-slug',
      'status',
      '-status',
      'tournament_id',
      '-tournament_id',
      'winner_id',
      '-winner_id',
    ]),
  ),
  v.minLength(1),
)

export type SortOverMatchesSchema = v.InferOutput<typeof SortOverMatchesSchema>

export const SortOverPlayersSchema = v.pipe(
  v.array(
    v.picklist([
      'birth_year',
      '-birth_year',
      'birthday',
      '-birthday',
      'first_name',
      '-first_name',
      'hometown',
      '-hometown',
      'id',
      '-id',
      'last_name',
      '-last_name',
      'name',
      '-name',
      'nationality',
      '-nationality',
      'role',
      '-role',
      'slug',
      '-slug',
      'videogame_id',
      '-videogame_id',
      'team_id',
      '-team_id',
    ]),
  ),
  v.minLength(1),
)

export type SortOverPlayersSchema = v.InferOutput<typeof SortOverPlayersSchema>

export const SortOverSeriesSchema = v.pipe(
  v.array(
    v.picklist([
      'begin_at',
      '-begin_at',
      'description',
      '-description',
      'end_at',
      '-end_at',
      'id',
      '-id',
      'league_id',
      '-league_id',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'season',
      '-season',
      'slug',
      '-slug',
      'tier',
      '-tier',
      'winner_id',
      '-winner_id',
      'winner_type',
      '-winner_type',
      'year',
      '-year',
    ]),
  ),
  v.minLength(1),
)

export type SortOverSeriesSchema = v.InferOutput<typeof SortOverSeriesSchema>

export const SortOverShortTournamentsSchema = v.pipe(
  v.array(
    v.picklist([
      'begin_at',
      '-begin_at',
      'end_at',
      '-end_at',
      'id',
      '-id',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'prizepool',
      '-prizepool',
      'serie_id',
      '-serie_id',
      'slug',
      '-slug',
      'winner_id',
      '-winner_id',
      'winner_type',
      '-winner_type',
    ]),
  ),
  v.minLength(1),
)

export type SortOverShortTournamentsSchema = v.InferOutput<typeof SortOverShortTournamentsSchema>

export const SortOverShortVideogameVersionsSchema = v.pipe(
  v.array(v.picklist(['current', '-current', 'name', '-name'])),
  v.minLength(1),
)

export type SortOverShortVideogameVersionsSchema = v.InferOutput<
  typeof SortOverShortVideogameVersionsSchema
>

export const SortOverTeamsSchema = v.pipe(
  v.array(
    v.picklist([
      'acronym',
      '-acronym',
      'id',
      '-id',
      'location',
      '-location',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'slug',
      '-slug',
      'videogame_id',
      '-videogame_id',
    ]),
  ),
  v.minLength(1),
)

export type SortOverTeamsSchema = v.InferOutput<typeof SortOverTeamsSchema>

export const TypeOverAdditionIncidentsSchema = v.pipe(
  v.array(v.picklist(['league', 'match', 'player', 'serie', 'team', 'tournament'])),
  v.minLength(1),
)

export type TypeOverAdditionIncidentsSchema = v.InferOutput<typeof TypeOverAdditionIncidentsSchema>

export const TypeOverChangeIncidentsSchema = v.pipe(
  v.array(v.picklist(['league', 'match', 'player', 'serie', 'team', 'tournament'])),
  v.minLength(1),
)

export type TypeOverChangeIncidentsSchema = v.InferOutput<typeof TypeOverChangeIncidentsSchema>

export const TypeOverDeletionIncidentsSchema = v.pipe(
  v.array(v.picklist(['league', 'match', 'player', 'serie', 'team', 'tournament'])),
  v.minLength(1),
)

export type TypeOverDeletionIncidentsSchema = v.InferOutput<typeof TypeOverDeletionIncidentsSchema>

export const TypeOverIncidentsSchema = v.pipe(
  v.array(v.picklist(['league', 'match', 'player', 'serie', 'team', 'tournament'])),
  v.minLength(1),
)

export type TypeOverIncidentsSchema = v.InferOutput<typeof TypeOverIncidentsSchema>

export const VideogameOverAdditionIncidentsSchema = v.pipe(
  v.array(VideogameIDOrSlugSchema),
  v.minLength(1),
)

export type VideogameOverAdditionIncidentsSchema = v.InferOutput<
  typeof VideogameOverAdditionIncidentsSchema
>

export const VideogameOverChangeIncidentsSchema = v.pipe(
  v.array(VideogameIDOrSlugSchema),
  v.minLength(1),
)

export type VideogameOverChangeIncidentsSchema = v.InferOutput<
  typeof VideogameOverChangeIncidentsSchema
>

export const VideogameOverDeletionIncidentsSchema = v.pipe(
  v.array(VideogameIDOrSlugSchema),
  v.minLength(1),
)

export type VideogameOverDeletionIncidentsSchema = v.InferOutput<
  typeof VideogameOverDeletionIncidentsSchema
>

export const VideogameOverIncidentsSchema = v.pipe(v.array(VideogameIDOrSlugSchema), v.minLength(1))

export type VideogameOverIncidentsSchema = v.InferOutput<typeof VideogameOverIncidentsSchema>
