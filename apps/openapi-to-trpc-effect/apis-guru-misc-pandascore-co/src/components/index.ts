import { Schema } from 'effect'

export const IncidentChangeTypeSchema = Schema.Literals(['creation', 'deletion', 'update'])

export type IncidentChangeTypeSchema = Schema.Schema.Type<typeof IncidentChangeTypeSchema>

export const LeagueIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type LeagueIDSchema = Schema.Schema.Type<typeof LeagueIDSchema>

export const MatchIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type MatchIDSchema = Schema.Schema.Type<typeof MatchIDSchema>

export const PlayerIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type PlayerIDSchema = Schema.Schema.Type<typeof PlayerIDSchema>

export const SerieIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type SerieIDSchema = Schema.Schema.Type<typeof SerieIDSchema>

export const TeamIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type TeamIDSchema = Schema.Schema.Type<typeof TeamIDSchema>

export const TournamentIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type TournamentIDSchema = Schema.Schema.Type<typeof TournamentIDSchema>

export const IncidentIDSchema = Schema.Union([
  LeagueIDSchema,
  MatchIDSchema,
  PlayerIDSchema,
  SerieIDSchema,
  TeamIDSchema,
  TournamentIDSchema,
]).annotate({ description: 'An incident ID' })

export type IncidentIDSchema = Schema.Schema.Type<typeof IncidentIDSchema>

export const IncidentModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type IncidentModifiedAtSchema = Schema.Schema.Type<typeof IncidentModifiedAtSchema>

export const LeagueImageURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type LeagueImageURLSchema = Schema.Schema.Type<typeof LeagueImageURLSchema>

export const LeagueModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type LeagueModifiedAtSchema = Schema.Schema.Type<typeof LeagueModifiedAtSchema>

export const LeagueNameSchema = Schema.String

export type LeagueNameSchema = Schema.Schema.Type<typeof LeagueNameSchema>

export const SerieBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type SerieBeginAtSchema = Schema.Schema.Type<typeof SerieBeginAtSchema>

export const SerieDescriptionSchema = Schema.String

export type SerieDescriptionSchema = Schema.Schema.Type<typeof SerieDescriptionSchema>

export const SerieEndAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type SerieEndAtSchema = Schema.Schema.Type<typeof SerieEndAtSchema>

export const SerieFullNameSchema = Schema.String

export type SerieFullNameSchema = Schema.Schema.Type<typeof SerieFullNameSchema>

export const SerieModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type SerieModifiedAtSchema = Schema.Schema.Type<typeof SerieModifiedAtSchema>

export const SerieNameSchema = Schema.String

export type SerieNameSchema = Schema.Schema.Type<typeof SerieNameSchema>

export const SerieSeasonSchema = Schema.String

export type SerieSeasonSchema = Schema.Schema.Type<typeof SerieSeasonSchema>

export const SerieSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type SerieSlugSchema = Schema.Schema.Type<typeof SerieSlugSchema>

export const SerieTierSchema = Schema.String

export type SerieTierSchema = Schema.Schema.Type<typeof SerieTierSchema>

export const OpponentIDSchema = Schema.Union([PlayerIDSchema, TeamIDSchema])

export type OpponentIDSchema = Schema.Schema.Type<typeof OpponentIDSchema>

export const OpponentTypeSchema = Schema.Literals(['Player', 'Team'])

export type OpponentTypeSchema = Schema.Schema.Type<typeof OpponentTypeSchema>

export const SerieYearSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(2012),
)

export type SerieYearSchema = Schema.Schema.Type<typeof SerieYearSchema>

export const BaseSerieSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(SerieBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    description: Schema.NullOr(SerieDescriptionSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(SerieEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: Schema.NullOr(SerieNameSchema).annotate({ jsonSchemaDeprecated: false }),
    season: Schema.NullOr(SerieSeasonSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: SerieSlugSchema,
    tier: Schema.NullOr(SerieTierSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
    year: SerieYearSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'description',
          'end_at',
          'full_name',
          'id',
          'league_id',
          'modified_at',
          'name',
          'season',
          'slug',
          'tier',
          'winner_id',
          'winner_type',
          'year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BaseSerieSchema = Schema.Schema.Type<typeof BaseSerieSchema>

export const BaseSeriesSchema = Schema.Array(BaseSerieSchema)

export type BaseSeriesSchema = Schema.Schema.Type<typeof BaseSeriesSchema>

export const LeagueSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9:_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type LeagueSlugSchema = Schema.Schema.Type<typeof LeagueSlugSchema>

export const LeagueURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type LeagueURLSchema = Schema.Schema.Type<typeof LeagueURLSchema>

export const VideogameVersionSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+$/),
)

export type VideogameVersionSchema = Schema.Schema.Type<typeof VideogameVersionSchema>

export const LeagueVideogameLoLSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(1),
    name: Schema.Literal('LoL'),
    slug: Schema.Literal('league-of-legends'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameLoLSchema = Schema.Schema.Type<typeof LeagueVideogameLoLSchema>

export const LeagueVideogameCSGOSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(3),
    name: Schema.Literal('CS:GO'),
    slug: Schema.Literal('cs-go'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameCSGOSchema = Schema.Schema.Type<typeof LeagueVideogameCSGOSchema>

export const LeagueVideogameDota2Schema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(4),
    name: Schema.Literal('Dota 2'),
    slug: Schema.Literal('dota-2'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameDota2Schema = Schema.Schema.Type<typeof LeagueVideogameDota2Schema>

export const LeagueVideogameOverwatchSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(14),
    name: Schema.Literal('Overwatch'),
    slug: Schema.Literal('ow'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameOverwatchSchema = Schema.Schema.Type<
  typeof LeagueVideogameOverwatchSchema
>

export const LeagueVideogamePUBGSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(20),
    name: Schema.Literal('PUBG'),
    slug: Schema.Literal('pubg'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogamePUBGSchema = Schema.Schema.Type<typeof LeagueVideogamePUBGSchema>

export const LeagueVideogameRocketLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(22),
    name: Schema.Literal('Rocket League'),
    slug: Schema.Literal('rl'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameRocketLeagueSchema = Schema.Schema.Type<
  typeof LeagueVideogameRocketLeagueSchema
>

export const LeagueVideogameCodmwSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(23),
    name: Schema.Literal('Call of Duty'),
    slug: Schema.Literal('cod-mw'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameCodmwSchema = Schema.Schema.Type<typeof LeagueVideogameCodmwSchema>

export const LeagueVideogameR6siegeSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(24),
    name: Schema.Literal('Rainbow 6 Siege'),
    slug: Schema.Literal('r6-siege'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameR6siegeSchema = Schema.Schema.Type<typeof LeagueVideogameR6siegeSchema>

export const LeagueVideogameFifaSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(25),
    name: Schema.Literal('FIFA'),
    slug: Schema.Literal('fifa'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameFifaSchema = Schema.Schema.Type<typeof LeagueVideogameFifaSchema>

export const LeagueVideogameValorantSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(26),
    name: Schema.Literal('Valorant'),
    slug: Schema.Literal('valorant'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameValorantSchema = Schema.Schema.Type<typeof LeagueVideogameValorantSchema>

export const LeagueVideogameSchema = Schema.Union([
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

export type LeagueVideogameSchema = Schema.Schema.Type<typeof LeagueVideogameSchema>

export const LeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: LeagueIDSchema,
    image_url: Schema.NullOr(LeagueImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: Schema.NullOr(LeagueURLSchema).annotate({ jsonSchemaDeprecated: false }),
    videogame: LeagueVideogameSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'image_url', 'modified_at', 'name', 'series', 'slug', 'url', 'videogame'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueSchema = Schema.Schema.Type<typeof LeagueSchema>

export const IncidentOfTypeLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: LeagueSchema,
    type: Schema.Literal('league'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed league', jsonSchemaDeprecated: false })

export type IncidentOfTypeLeagueSchema = Schema.Schema.Type<typeof IncidentOfTypeLeagueSchema>

export const MatchBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchBeginAtSchema = Schema.Schema.Type<typeof MatchBeginAtSchema>

export const MatchDetailedStatsSchema = Schema.Boolean.annotate({
  description: 'Whether the match offers full stats',
})

export type MatchDetailedStatsSchema = Schema.Schema.Type<typeof MatchDetailedStatsSchema>

export const MatchIsDrawSchema = Schema.Boolean.annotate({
  description: 'Whether result of the match is a draw',
})

export type MatchIsDrawSchema = Schema.Schema.Type<typeof MatchIsDrawSchema>

export const MatchEndAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchEndAtSchema = Schema.Schema.Type<typeof MatchEndAtSchema>

export const MatchIsForfeitSchema = Schema.Boolean.annotate({
  description: 'Whether match was forfeited',
})

export type MatchIsForfeitSchema = Schema.Schema.Type<typeof MatchIsForfeitSchema>

export const GameBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type GameBeginAtSchema = Schema.Schema.Type<typeof GameBeginAtSchema>

export const GameCompleteSchema = Schema.Boolean.annotate({
  description: "Whether game data are complete and won't change",
})

export type GameCompleteSchema = Schema.Schema.Type<typeof GameCompleteSchema>

export const GameDetailedStatsSchema = Schema.Boolean.annotate({
  description: 'Whether the game offers full stats',
})

export type GameDetailedStatsSchema = Schema.Schema.Type<typeof GameDetailedStatsSchema>

export const GameEndAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type GameEndAtSchema = Schema.Schema.Type<typeof GameEndAtSchema>

export const GameIsFinishedSchema = Schema.Boolean.annotate({
  description: 'Whether game is finished',
})

export type GameIsFinishedSchema = Schema.Schema.Type<typeof GameIsFinishedSchema>

export const GameIsForfeitSchema = Schema.Boolean.annotate({
  description: 'Whether game is forfeit',
})

export type GameIsForfeitSchema = Schema.Schema.Type<typeof GameIsForfeitSchema>

export const LoLGameIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type LoLGameIDSchema = Schema.Schema.Type<typeof LoLGameIDSchema>

export const CSGOGameIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type CSGOGameIDSchema = Schema.Schema.Type<typeof CSGOGameIDSchema>

export const OwGameIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type OwGameIDSchema = Schema.Schema.Type<typeof OwGameIDSchema>

export const Dota2GameIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type Dota2GameIDSchema = Schema.Schema.Type<typeof Dota2GameIDSchema>

export const PUBGGameIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type PUBGGameIDSchema = Schema.Schema.Type<typeof PUBGGameIDSchema>

export const GameIDSchema = Schema.Union([
  LoLGameIDSchema,
  CSGOGameIDSchema,
  OwGameIDSchema,
  Dota2GameIDSchema,
  PUBGGameIDSchema,
]).annotate({ description: 'A game ID' })

export type GameIDSchema = Schema.Schema.Type<typeof GameIDSchema>

export const GameLengthSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type GameLengthSchema = Schema.Schema.Type<typeof GameLengthSchema>

export const GamePositionSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type GamePositionSchema = Schema.Schema.Type<typeof GamePositionSchema>

export const GameStatusSchema = Schema.Literals([
  'finished',
  'not_played',
  'not_started',
  'running',
])

export type GameStatusSchema = Schema.Schema.Type<typeof GameStatusSchema>

export const GameVideoUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type GameVideoUrlSchema = Schema.Schema.Type<typeof GameVideoUrlSchema>

export const GameWinnerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type GameWinnerSchema = Schema.Schema.Type<typeof GameWinnerSchema>

export const GameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: GameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'id',
          'length',
          'match_id',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type GameSchema = Schema.Schema.Type<typeof GameSchema>

export const GamesSchema = Schema.Array(GameSchema)

export type GamesSchema = Schema.Schema.Type<typeof GamesSchema>

export const BaseLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: LeagueIDSchema,
    image_url: Schema.NullOr(LeagueImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    slug: LeagueSlugSchema,
    url: Schema.NullOr(LeagueURLSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'image_url', 'modified_at', 'name', 'slug', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BaseLeagueSchema = Schema.Schema.Type<typeof BaseLeagueSchema>

export const MatchLiveOpensAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchLiveOpensAtSchema = Schema.Schema.Type<typeof MatchLiveOpensAtSchema>

export const MatchLiveIsSupportedSchema = Schema.Boolean.annotate({
  description: 'Whether live is supported',
})

export type MatchLiveIsSupportedSchema = Schema.Schema.Type<typeof MatchLiveIsSupportedSchema>

export const MatchLiveURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type MatchLiveURLSchema = Schema.Schema.Type<typeof MatchLiveURLSchema>

export const MatchLiveSchema = Schema.StructWithRest(
  Schema.Struct({
    opens_at: Schema.NullOr(MatchLiveOpensAtSchema).annotate({ jsonSchemaDeprecated: false }),
    supported: MatchLiveIsSupportedSchema,
    url: Schema.NullOr(MatchLiveURLSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opens_at', 'supported', 'url'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchLiveSchema = Schema.Schema.Type<typeof MatchLiveSchema>

export const MatchEmbedLiveVideoURLDeprecatedSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'Use `.streams.official.embed_url` instead' })

export type MatchEmbedLiveVideoURLDeprecatedSchema = Schema.Schema.Type<
  typeof MatchEmbedLiveVideoURLDeprecatedSchema
>

export const MatchTypeSchema = Schema.Literals(['best_of', 'custom', 'first_to', 'ow_best_of'])

export type MatchTypeSchema = Schema.Schema.Type<typeof MatchTypeSchema>

export const MatchModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchModifiedAtSchema = Schema.Schema.Type<typeof MatchModifiedAtSchema>

export const MatchNameSchema = Schema.String

export type MatchNameSchema = Schema.Schema.Type<typeof MatchNameSchema>

export const GameCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'Number of games' })

export type GameCountSchema = Schema.Schema.Type<typeof GameCountSchema>

export const MatchOfficialStreamURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'Use `.streams.official.raw_url` instead' })

export type MatchOfficialStreamURLSchema = Schema.Schema.Type<typeof MatchOfficialStreamURLSchema>

export const PlayerBirthYearSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate(
  { description: 'Not present if the client did not subscribe to the appropriate plan.' },
)

export type PlayerBirthYearSchema = Schema.Schema.Type<typeof PlayerBirthYearSchema>

export const PlayerBirthdaySchema = Schema.String.annotate({
  description: 'Not present if the client did not subscribe to the appropriate plan.',
})

export type PlayerBirthdaySchema = Schema.Schema.Type<typeof PlayerBirthdaySchema>

export const PlayerFirstNameSchema = Schema.String

export type PlayerFirstNameSchema = Schema.Schema.Type<typeof PlayerFirstNameSchema>

export const PlayerHometownSchema = Schema.String

export type PlayerHometownSchema = Schema.Schema.Type<typeof PlayerHometownSchema>

export const PlayerImageURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type PlayerImageURLSchema = Schema.Schema.Type<typeof PlayerImageURLSchema>

export const PlayerLastNameSchema = Schema.String

export type PlayerLastNameSchema = Schema.Schema.Type<typeof PlayerLastNameSchema>

export const PlayerNameSchema = Schema.String

export type PlayerNameSchema = Schema.Schema.Type<typeof PlayerNameSchema>

export const PlayerNationalitySchema = Schema.String

export type PlayerNationalitySchema = Schema.Schema.Type<typeof PlayerNationalitySchema>

export const PlayerRoleSlugSchema = Schema.String

export type PlayerRoleSlugSchema = Schema.Schema.Type<typeof PlayerRoleSlugSchema>

export const PlayerSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type PlayerSlugSchema = Schema.Schema.Type<typeof PlayerSlugSchema>

export const BasePlayerSchema = Schema.StructWithRest(
  Schema.Struct({
    birth_year: Schema.NullOr(PlayerBirthYearSchema).annotate({ jsonSchemaDeprecated: false }),
    birthday: Schema.NullOr(PlayerBirthdaySchema).annotate({ jsonSchemaDeprecated: false }),
    first_name: Schema.NullOr(PlayerFirstNameSchema).annotate({ jsonSchemaDeprecated: false }),
    hometown: Schema.NullOr(PlayerHometownSchema).annotate({ jsonSchemaDeprecated: false }),
    id: PlayerIDSchema,
    image_url: Schema.NullOr(PlayerImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    last_name: Schema.NullOr(PlayerLastNameSchema).annotate({ jsonSchemaDeprecated: false }),
    name: PlayerNameSchema,
    nationality: Schema.NullOr(PlayerNationalitySchema).annotate({ jsonSchemaDeprecated: false }),
    role: Schema.NullOr(PlayerRoleSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: Schema.NullOr(PlayerSlugSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'birth_year',
          'birthday',
          'first_name',
          'hometown',
          'id',
          'image_url',
          'last_name',
          'name',
          'nationality',
          'role',
          'slug',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BasePlayerSchema = Schema.Schema.Type<typeof BasePlayerSchema>

export const TeamAcronymSchema = Schema.String

export type TeamAcronymSchema = Schema.Schema.Type<typeof TeamAcronymSchema>

export const TeamImageURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type TeamImageURLSchema = Schema.Schema.Type<typeof TeamImageURLSchema>

export const TeamLocationSchema = Schema.String.annotate({
  description: "The team's organization location",
})

export type TeamLocationSchema = Schema.Schema.Type<typeof TeamLocationSchema>

export const TeamModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TeamModifiedAtSchema = Schema.Schema.Type<typeof TeamModifiedAtSchema>

export const TeamNameSchema = Schema.String

export type TeamNameSchema = Schema.Schema.Type<typeof TeamNameSchema>

export const TeamSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TeamSlugSchema = Schema.Schema.Type<typeof TeamSlugSchema>

export const BaseTeamSchema = Schema.StructWithRest(
  Schema.Struct({
    acronym: Schema.NullOr(TeamAcronymSchema).annotate({ jsonSchemaDeprecated: false }),
    id: TeamIDSchema,
    image_url: Schema.NullOr(TeamImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    location: Schema.NullOr(TeamLocationSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    slug: Schema.NullOr(TeamSlugSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['acronym', 'id', 'image_url', 'location', 'modified_at', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BaseTeamSchema = Schema.Schema.Type<typeof BaseTeamSchema>

export const BaseOpponentSchema = Schema.Union([BasePlayerSchema, BaseTeamSchema])

export type BaseOpponentSchema = Schema.Schema.Type<typeof BaseOpponentSchema>

export const OpponentSchema = Schema.StructWithRest(
  Schema.Struct({ opponent: BaseOpponentSchema, type: OpponentTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opponent', 'type'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type OpponentSchema = Schema.Schema.Type<typeof OpponentSchema>

export const OpponentsSchema = Schema.Array(OpponentSchema)

export type OpponentsSchema = Schema.Schema.Type<typeof OpponentsSchema>

export const MatchOriginalScheduledAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchOriginalScheduledAtSchema = Schema.Schema.Type<
  typeof MatchOriginalScheduledAtSchema
>

export const MatchIsRescheduledSchema = Schema.Boolean.annotate({
  description: 'Whether match has been rescheduled',
})

export type MatchIsRescheduledSchema = Schema.Schema.Type<typeof MatchIsRescheduledSchema>

export const MatchScoreSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type MatchScoreSchema = Schema.Schema.Type<typeof MatchScoreSchema>

export const MatchTeamResultSchema = Schema.StructWithRest(
  Schema.Struct({ score: MatchScoreSchema, team_id: TeamIDSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['score', 'team_id'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchTeamResultSchema = Schema.Schema.Type<typeof MatchTeamResultSchema>

export const MatchPlayerResultSchema = Schema.StructWithRest(
  Schema.Struct({ player_id: PlayerIDSchema, score: MatchScoreSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['player_id', 'score'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchPlayerResultSchema = Schema.Schema.Type<typeof MatchPlayerResultSchema>

export const MatchResultSchema = Schema.Union([MatchTeamResultSchema, MatchPlayerResultSchema])

export type MatchResultSchema = Schema.Schema.Type<typeof MatchResultSchema>

export const MatchResultsSchema = Schema.Array(MatchResultSchema)

export type MatchResultsSchema = Schema.Schema.Type<typeof MatchResultsSchema>

export const MatchScheduledAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchScheduledAtSchema = Schema.Schema.Type<typeof MatchScheduledAtSchema>

export const MatchSlugSchema = Schema.String.check(
  Schema.isPattern(/^[ a-zA-Z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MatchSlugSchema = Schema.Schema.Type<typeof MatchSlugSchema>

export const MatchStatusSchema = Schema.Literals([
  'canceled',
  'finished',
  'not_started',
  'postponed',
  'running',
])

export type MatchStatusSchema = Schema.Schema.Type<typeof MatchStatusSchema>

export const MatchEmbedLiveVideoURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type MatchEmbedLiveVideoURLSchema = Schema.Schema.Type<typeof MatchEmbedLiveVideoURLSchema>

export const MatchLiveVideoRawURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type MatchLiveVideoRawURLSchema = Schema.Schema.Type<typeof MatchLiveVideoRawURLSchema>

export const MatchLocalizedStreamSchema = Schema.StructWithRest(
  Schema.Struct({
    embed_url: Schema.NullOr(MatchEmbedLiveVideoURLSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    raw_url: Schema.NullOr(MatchLiveVideoRawURLSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['embed_url', 'raw_url'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchLocalizedStreamSchema = Schema.Schema.Type<typeof MatchLocalizedStreamSchema>

export const MatchLocalizedStreamsSchema = Schema.StructWithRest(
  Schema.Struct({
    english: MatchLocalizedStreamSchema,
    official: MatchLocalizedStreamSchema,
    russian: MatchLocalizedStreamSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['english', 'official', 'russian'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: true })

export type MatchLocalizedStreamsSchema = Schema.Schema.Type<typeof MatchLocalizedStreamsSchema>

export const StreamEmbedURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'URL to embed in an iframe.' })

export type StreamEmbedURLSchema = Schema.Schema.Type<typeof StreamEmbedURLSchema>

export const StreamLanguageSchema = Schema.Literals([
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
]).annotate({ description: 'Language alpha-2 code according to ISO 649-1 standard.' })

export type StreamLanguageSchema = Schema.Schema.Type<typeof StreamLanguageSchema>

export const StreamIsMainSchema = Schema.Boolean.annotate({
  description: 'Whether it is the main stream. Main stream is always official.',
})

export type StreamIsMainSchema = Schema.Schema.Type<typeof StreamIsMainSchema>

export const StreamIsOfficialSchema = Schema.Boolean.annotate({
  description: 'Whether it is an official broadcast.',
})

export type StreamIsOfficialSchema = Schema.Schema.Type<typeof StreamIsOfficialSchema>

export const StreamURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'URL to the stream on host website.' })

export type StreamURLSchema = Schema.Schema.Type<typeof StreamURLSchema>

export const StreamSchema = Schema.StructWithRest(
  Schema.Struct({
    embed_url: Schema.NullOr(StreamEmbedURLSchema).annotate({ jsonSchemaDeprecated: false }),
    language: StreamLanguageSchema,
    main: StreamIsMainSchema,
    official: StreamIsOfficialSchema,
    raw_url: StreamURLSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['embed_url', 'language', 'main', 'official', 'raw_url'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type StreamSchema = Schema.Schema.Type<typeof StreamSchema>

export const StreamsListSchema = Schema.Array(StreamSchema)

export type StreamsListSchema = Schema.Schema.Type<typeof StreamsListSchema>

export const TournamentBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TournamentBeginAtSchema = Schema.Schema.Type<typeof TournamentBeginAtSchema>

export const TournamentEndAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TournamentEndAtSchema = Schema.Schema.Type<typeof TournamentEndAtSchema>

export const TournamentLiveSupportedSchema = Schema.Boolean.annotate({
  description: 'Whether live is supported',
})

export type TournamentLiveSupportedSchema = Schema.Schema.Type<typeof TournamentLiveSupportedSchema>

export const TournamentModifiedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TournamentModifiedAtSchema = Schema.Schema.Type<typeof TournamentModifiedAtSchema>

export const TournamentNameSchema = Schema.String

export type TournamentNameSchema = Schema.Schema.Type<typeof TournamentNameSchema>

export const TournamentPrizepoolSchema = Schema.String

export type TournamentPrizepoolSchema = Schema.Schema.Type<typeof TournamentPrizepoolSchema>

export const TournamentSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type TournamentSlugSchema = Schema.Schema.Type<typeof TournamentSlugSchema>

export const BaseTournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(TournamentBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(TournamentEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: Schema.NullOr(TournamentPrizepoolSchema).annotate({ jsonSchemaDeprecated: false }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'end_at',
          'id',
          'league_id',
          'live_supported',
          'modified_at',
          'name',
          'prizepool',
          'serie_id',
          'slug',
          'winner_id',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BaseTournamentSchema = Schema.Schema.Type<typeof BaseTournamentSchema>

export const CurrentVideogameSchema = Schema.declare(
  (
    input: unknown,
  ): input is
    | { id: 1; name: 'LoL'; slug: 'league-of-legends' }
    | { id: 3; name: 'CS:GO'; slug: 'cs-go' }
    | { id: 4; name: 'Dota 2'; slug: 'dota-2' }
    | { id: 14; name: 'Overwatch'; slug: 'ow' }
    | { id: 20; name: 'PUBG'; slug: 'pubg' }
    | { id: 22; name: 'Rocket League'; slug: 'rl' }
    | { id: 23; name: 'Call of Duty'; slug: 'cod-mw' }
    | { id: 24; name: 'Rainbow 6 Siege'; slug: 'r6-siege' }
    | { id: 25; name: 'FIFA'; slug: 'fifa' }
    | { id: 26; name: 'Valorant'; slug: 'valorant' } =>
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 1 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'LoL' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'league-of-legends') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 3 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'CS:GO' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'cs-go') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 4 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Dota 2' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'dota-2') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 14 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Overwatch' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'ow') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 20 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'PUBG' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'pubg') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 22 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Rocket League' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'rl') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 23 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Call of Duty' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'cod-mw') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 24 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Rainbow 6 Siege' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'r6-siege') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 25 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'FIFA' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'fifa') ||
    (typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 3 &&
      Object.hasOwn(input, 'id') &&
      Reflect.get(input, 'id') === 26 &&
      Object.hasOwn(input, 'name') &&
      Reflect.get(input, 'name') === 'Valorant' &&
      Object.hasOwn(input, 'slug') &&
      Reflect.get(input, 'slug') === 'valorant'),
)

export type CurrentVideogameSchema = Schema.Schema.Type<typeof CurrentVideogameSchema>

export const VideogameVersionIsCurrentSchema = Schema.Boolean.annotate({
  description: 'Whether this videogame version is current',
})

export type VideogameVersionIsCurrentSchema = Schema.Schema.Type<
  typeof VideogameVersionIsCurrentSchema
>

export const ShortVideogameVersionSchema = Schema.StructWithRest(
  Schema.Struct({ current: VideogameVersionIsCurrentSchema, name: VideogameVersionSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current', 'name'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type ShortVideogameVersionSchema = Schema.Schema.Type<typeof ShortVideogameVersionSchema>

export const MatchSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(MatchBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: Schema.NullOr(MatchEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    games: GamesSchema,
    id: MatchIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: Schema.NullOr(MatchEmbedLiveVideoURLDeprecatedSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: Schema.NullOr(MatchOfficialStreamURLSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: Schema.NullOr(MatchOriginalScheduledAtSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    rescheduled: Schema.NullOr(MatchIsRescheduledSchema).annotate({ jsonSchemaDeprecated: false }),
    results: MatchResultsSchema,
    scheduled_at: Schema.NullOr(MatchScheduledAtSchema).annotate({ jsonSchemaDeprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: Schema.NullOr(MatchSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: Schema.NullOr(ShortVideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    winner: Schema.NullOr(BaseOpponentSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'detailed_stats',
          'draw',
          'end_at',
          'forfeit',
          'game_advantage',
          'games',
          'id',
          'league',
          'league_id',
          'live',
          'live_embed_url',
          'match_type',
          'modified_at',
          'name',
          'number_of_games',
          'official_stream_url',
          'opponents',
          'original_scheduled_at',
          'rescheduled',
          'results',
          'scheduled_at',
          'serie',
          'serie_id',
          'slug',
          'status',
          'streams',
          'streams_list',
          'tournament',
          'tournament_id',
          'videogame',
          'videogame_version',
          'winner',
          'winner_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchSchema = Schema.Schema.Type<typeof MatchSchema>

export const IncidentOfTypeMatchSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: MatchSchema,
    type: Schema.Literal('match'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed match', jsonSchemaDeprecated: false })

export type IncidentOfTypeMatchSchema = Schema.Schema.Type<typeof IncidentOfTypeMatchSchema>

export const PlayerSchema = Schema.StructWithRest(
  Schema.Struct({
    birth_year: Schema.optionalKey(
      Schema.NullOr(PlayerBirthYearSchema).annotate({ jsonSchemaDeprecated: false }),
    ),
    birthday: Schema.optionalKey(
      Schema.NullOr(PlayerBirthdaySchema).annotate({ jsonSchemaDeprecated: false }),
    ),
    current_team: Schema.NullOr(BaseTeamSchema).annotate({ jsonSchemaDeprecated: false }),
    current_videogame: Schema.NullOr(CurrentVideogameSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_name: Schema.NullOr(PlayerFirstNameSchema).annotate({ jsonSchemaDeprecated: false }),
    hometown: Schema.NullOr(PlayerHometownSchema).annotate({ jsonSchemaDeprecated: false }),
    id: PlayerIDSchema,
    image_url: Schema.NullOr(PlayerImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    last_name: Schema.NullOr(PlayerLastNameSchema).annotate({ jsonSchemaDeprecated: false }),
    name: PlayerNameSchema,
    nationality: Schema.NullOr(PlayerNationalitySchema).annotate({ jsonSchemaDeprecated: false }),
    role: Schema.NullOr(PlayerRoleSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: Schema.NullOr(PlayerSlugSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'birth_year',
          'birthday',
          'current_team',
          'current_videogame',
          'first_name',
          'hometown',
          'id',
          'image_url',
          'last_name',
          'name',
          'nationality',
          'role',
          'slug',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type PlayerSchema = Schema.Schema.Type<typeof PlayerSchema>

export const IncidentOfTypePlayerSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: PlayerSchema,
    type: Schema.Literal('player'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed player', jsonSchemaDeprecated: false })

export type IncidentOfTypePlayerSchema = Schema.Schema.Type<typeof IncidentOfTypePlayerSchema>

export const BaseTournamentsSchema = Schema.Array(BaseTournamentSchema)

export type BaseTournamentsSchema = Schema.Schema.Type<typeof BaseTournamentsSchema>

export const VideogameTitleIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type VideogameTitleIDSchema = Schema.Schema.Type<typeof VideogameTitleIDSchema>

export const VideogameTitleNameSchema = Schema.String

export type VideogameTitleNameSchema = Schema.Schema.Type<typeof VideogameTitleNameSchema>

export const VideogameIDSchema = Schema.Literals([1, 3, 4, 14, 20, 22, 23, 24, 25, 26]).annotate({
  description: 'A videogame ID',
})

export type VideogameIDSchema = Schema.Schema.Type<typeof VideogameIDSchema>

export const VideogameTitleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: VideogameTitleIDSchema,
    name: VideogameTitleNameSchema,
    videogame_id: VideogameIDSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'videogame_id'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameTitleSchema = Schema.Schema.Type<typeof VideogameTitleSchema>

export const SerieSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(SerieBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    description: Schema.NullOr(SerieDescriptionSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(SerieEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: Schema.NullOr(SerieNameSchema).annotate({ jsonSchemaDeprecated: false }),
    season: Schema.NullOr(SerieSeasonSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: SerieSlugSchema,
    tier: Schema.NullOr(SerieTierSchema).annotate({ jsonSchemaDeprecated: false }),
    tournaments: BaseTournamentsSchema,
    videogame: CurrentVideogameSchema,
    videogame_title: Schema.NullOr(VideogameTitleSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
    year: SerieYearSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'description',
          'end_at',
          'full_name',
          'id',
          'league',
          'league_id',
          'modified_at',
          'name',
          'season',
          'slug',
          'tier',
          'tournaments',
          'videogame',
          'videogame_title',
          'winner_id',
          'winner_type',
          'year',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A serie, an occurrence of a league event',
    jsonSchemaDeprecated: false,
  })

export type SerieSchema = Schema.Schema.Type<typeof SerieSchema>

export const IncidentOfTypeSerieSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: SerieSchema,
    type: Schema.Literal('serie'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed serie', jsonSchemaDeprecated: false })

export type IncidentOfTypeSerieSchema = Schema.Schema.Type<typeof IncidentOfTypeSerieSchema>

export const BasePlayersSchema = Schema.Array(BasePlayerSchema)

export type BasePlayersSchema = Schema.Schema.Type<typeof BasePlayersSchema>

export const TeamSchema = Schema.StructWithRest(
  Schema.Struct({
    acronym: Schema.NullOr(TeamAcronymSchema).annotate({ jsonSchemaDeprecated: false }),
    current_videogame: Schema.NullOr(CurrentVideogameSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: TeamIDSchema,
    image_url: Schema.NullOr(TeamImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    location: Schema.NullOr(TeamLocationSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    players: BasePlayersSchema,
    slug: Schema.NullOr(TeamSlugSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acronym',
          'current_videogame',
          'id',
          'image_url',
          'location',
          'modified_at',
          'name',
          'players',
          'slug',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type TeamSchema = Schema.Schema.Type<typeof TeamSchema>

export const IncidentOfTypeTeamSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TeamSchema,
    type: Schema.Literal('team'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed team', jsonSchemaDeprecated: false })

export type IncidentOfTypeTeamSchema = Schema.Schema.Type<typeof IncidentOfTypeTeamSchema>

export const TournamentRosterItemSchema = Schema.StructWithRest(
  Schema.Struct({ players: BasePlayersSchema, team: BaseTeamSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['players', 'team'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type TournamentRosterItemSchema = Schema.Schema.Type<typeof TournamentRosterItemSchema>

export const TournamentRosterItemsSchema = Schema.Array(TournamentRosterItemSchema)

export type TournamentRosterItemsSchema = Schema.Schema.Type<typeof TournamentRosterItemsSchema>

export const BaseMatchSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(MatchBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: Schema.NullOr(MatchEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: Schema.NullOr(MatchEmbedLiveVideoURLDeprecatedSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: Schema.NullOr(MatchOfficialStreamURLSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    original_scheduled_at: Schema.NullOr(MatchOriginalScheduledAtSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    rescheduled: Schema.NullOr(MatchIsRescheduledSchema).annotate({ jsonSchemaDeprecated: false }),
    scheduled_at: Schema.NullOr(MatchScheduledAtSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: Schema.NullOr(MatchSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'detailed_stats',
          'draw',
          'end_at',
          'forfeit',
          'game_advantage',
          'id',
          'live',
          'live_embed_url',
          'match_type',
          'modified_at',
          'name',
          'number_of_games',
          'official_stream_url',
          'original_scheduled_at',
          'rescheduled',
          'scheduled_at',
          'slug',
          'status',
          'streams',
          'streams_list',
          'tournament_id',
          'winner_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BaseMatchSchema = Schema.Schema.Type<typeof BaseMatchSchema>

export const BaseMatchesSchema = Schema.Array(BaseMatchSchema)

export type BaseMatchesSchema = Schema.Schema.Type<typeof BaseMatchesSchema>

export const BaseTeamsSchema = Schema.Array(BaseTeamSchema)

export type BaseTeamsSchema = Schema.Schema.Type<typeof BaseTeamsSchema>

export const TournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(TournamentBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(TournamentEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    expected_roster: TournamentRosterItemsSchema,
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: Schema.NullOr(TournamentPrizepoolSchema).annotate({ jsonSchemaDeprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'end_at',
          'expected_roster',
          'id',
          'league',
          'league_id',
          'live_supported',
          'matches',
          'modified_at',
          'name',
          'prizepool',
          'serie',
          'serie_id',
          'slug',
          'teams',
          'videogame',
          'winner_id',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type TournamentSchema = Schema.Schema.Type<typeof TournamentSchema>

export const IncidentOfTypeTournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TournamentSchema,
    type: Schema.Literal('tournament'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An added or changed tournament', jsonSchemaDeprecated: false })

export type IncidentOfTypeTournamentSchema = Schema.Schema.Type<
  typeof IncidentOfTypeTournamentSchema
>

export const NonDeletionIncidentSchema = Schema.Union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
])

export type NonDeletionIncidentSchema = Schema.Schema.Type<typeof NonDeletionIncidentSchema>

export const AdditionIncidentsSchema = Schema.Array(NonDeletionIncidentSchema)

export type AdditionIncidentsSchema = Schema.Schema.Type<typeof AdditionIncidentsSchema>

export const BettingBaseTournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(TournamentBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(TournamentEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: Schema.NullOr(TournamentPrizepoolSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: TournamentSlugSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'end_at',
          'id',
          'league_id',
          'live_supported',
          'modified_at',
          'name',
          'prizepool',
          'slug',
          'winner_id',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingBaseTournamentSchema = Schema.Schema.Type<typeof BettingBaseTournamentSchema>

export const CSGOOutcomeSchema = Schema.Literals([
  'defused',
  'eliminated',
  'exploded',
  'planted_eliminated',
  'timeout',
])

export type CSGOOutcomeSchema = Schema.Schema.Type<typeof CSGOOutcomeSchema>

export const CSGORoundIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type CSGORoundIDSchema = Schema.Schema.Type<typeof CSGORoundIDSchema>

export const CSGOIsTerroristSchema = Schema.Boolean.annotate({
  description: 'For Counter Strike: Global Offensive: whether team is on T side',
})

export type CSGOIsTerroristSchema = Schema.Schema.Type<typeof CSGOIsTerroristSchema>

export const CSGOIsRoundWinnerSchema = Schema.Boolean.annotate({
  description: 'For Counter Strike: Global Offensive: whether team has won the round',
})

export type CSGOIsRoundWinnerSchema = Schema.Schema.Type<typeof CSGOIsRoundWinnerSchema>

export const BettingCSGOGameRoundTeamSchema = Schema.StructWithRest(
  Schema.Struct({
    outcome: CSGOOutcomeSchema,
    round: CSGORoundIDSchema,
    team_id: TeamIDSchema,
    terrorist: CSGOIsTerroristSchema,
    winner: CSGOIsRoundWinnerSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['outcome', 'round', 'team_id', 'terrorist', 'winner'].includes(key),
      ),
    ),
  )
  .annotate({ description: "Team's data for a Round", jsonSchemaDeprecated: false })

export type BettingCSGOGameRoundTeamSchema = Schema.Schema.Type<
  typeof BettingCSGOGameRoundTeamSchema
>

export const BettingCSGOGameRoundTeamsSchema = Schema.Array(BettingCSGOGameRoundTeamSchema)

export type BettingCSGOGameRoundTeamsSchema = Schema.Schema.Type<
  typeof BettingCSGOGameRoundTeamsSchema
>

export const BettingGameRoundTeamsSchema = Schema.Union([BettingCSGOGameRoundTeamsSchema])

export type BettingGameRoundTeamsSchema = Schema.Schema.Type<typeof BettingGameRoundTeamsSchema>

export const CSGOMapIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type CSGOMapIDSchema = Schema.Schema.Type<typeof CSGOMapIDSchema>

export const CSGOMapImageURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type CSGOMapImageURLSchema = Schema.Schema.Type<typeof CSGOMapImageURLSchema>

export const CSGOMapNameSchema = Schema.String

export type CSGOMapNameSchema = Schema.Schema.Type<typeof CSGOMapNameSchema>

export const CSGOMapSchema = Schema.StructWithRest(
  Schema.Struct({
    id: CSGOMapIDSchema,
    image_url: Schema.NullOr(CSGOMapImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    name: CSGOMapNameSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'image_url', 'name'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type CSGOMapSchema = Schema.Schema.Type<typeof CSGOMapSchema>

export const CSGONumberOfRoundsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'For Counter Strike: Global Offensive: number of rounds for a game' })

export type CSGONumberOfRoundsSchema = Schema.Schema.Type<typeof CSGONumberOfRoundsSchema>

export const BettingCSGOGameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_round_teams: Schema.NullOr(BettingGameRoundTeamsSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: CSGOGameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    map: Schema.NullOr(CSGOMapSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    number_of_rounds: Schema.NullOr(CSGONumberOfRoundsSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'game_round_teams',
          'id',
          'length',
          'map',
          'match_id',
          'number_of_rounds',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingCSGOGameSchema = Schema.Schema.Type<typeof BettingCSGOGameSchema>

export const BettingDota2GameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: Dota2GameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'id',
          'length',
          'match_id',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingDota2GameSchema = Schema.Schema.Type<typeof BettingDota2GameSchema>

export const LoLBaronKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLBaronKillsSchema = Schema.Schema.Type<typeof LoLBaronKillsSchema>

export const LoLTeamColorSchema = Schema.Literals(['blue', 'red'])

export type LoLTeamColorSchema = Schema.Schema.Type<typeof LoLTeamColorSchema>

export const LoLDragonKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLDragonKillsSchema = Schema.Schema.Type<typeof LoLDragonKillsSchema>

export const LoLTeamGotFirstBaronSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first baron Nashor',
})

export type LoLTeamGotFirstBaronSchema = Schema.Schema.Type<typeof LoLTeamGotFirstBaronSchema>

export const LoLTeamGotFirstBloodSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first blood',
})

export type LoLTeamGotFirstBloodSchema = Schema.Schema.Type<typeof LoLTeamGotFirstBloodSchema>

export const LoLTeamGotFirstDragonSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first dragon',
})

export type LoLTeamGotFirstDragonSchema = Schema.Schema.Type<typeof LoLTeamGotFirstDragonSchema>

export const LoLTeamGotFirstHeraldSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first herald',
})

export type LoLTeamGotFirstHeraldSchema = Schema.Schema.Type<typeof LoLTeamGotFirstHeraldSchema>

export const LoLTeamGotFirstInhibitorSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first inhibitor',
})

export type LoLTeamGotFirstInhibitorSchema = Schema.Schema.Type<
  typeof LoLTeamGotFirstInhibitorSchema
>

export const LoLTeamGotFirstTowerSchema = Schema.Boolean.annotate({
  description: 'For League-of-Legends: whether team got first tower',
})

export type LoLTeamGotFirstTowerSchema = Schema.Schema.Type<typeof LoLTeamGotFirstTowerSchema>

export const LoLGoldSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))

export type LoLGoldSchema = Schema.Schema.Type<typeof LoLGoldSchema>

export const LoLHeraldKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLHeraldKillsSchema = Schema.Schema.Type<typeof LoLHeraldKillsSchema>

export const LoLInhibitorKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLInhibitorKillsSchema = Schema.Schema.Type<typeof LoLInhibitorKillsSchema>

export const LoLTeamKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLTeamKillsSchema = Schema.Schema.Type<typeof LoLTeamKillsSchema>

export const LoLTowerKillsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LoLTowerKillsSchema = Schema.Schema.Type<typeof LoLTowerKillsSchema>

export const BettingLoLGameTeamSchema = Schema.StructWithRest(
  Schema.Struct({
    baron_kills: Schema.NullOr(LoLBaronKillsSchema).annotate({ jsonSchemaDeprecated: false }),
    color: LoLTeamColorSchema,
    dragon_kills: Schema.NullOr(LoLDragonKillsSchema).annotate({ jsonSchemaDeprecated: false }),
    first_baron: Schema.NullOr(LoLTeamGotFirstBaronSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_blood: Schema.NullOr(LoLTeamGotFirstBloodSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_dragon: Schema.NullOr(LoLTeamGotFirstDragonSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_herald: Schema.NullOr(LoLTeamGotFirstHeraldSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_inhibitor: Schema.NullOr(LoLTeamGotFirstInhibitorSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    first_tower: Schema.NullOr(LoLTeamGotFirstTowerSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    gold_earned: Schema.NullOr(LoLGoldSchema).annotate({ jsonSchemaDeprecated: false }),
    herald_kill: Schema.NullOr(LoLHeraldKillsSchema).annotate({ jsonSchemaDeprecated: false }),
    inhibitor_kills: Schema.NullOr(LoLInhibitorKillsSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    team_id: TeamIDSchema,
    team_kills: Schema.NullOr(LoLTeamKillsSchema).annotate({ jsonSchemaDeprecated: false }),
    tower_kills: Schema.NullOr(LoLTowerKillsSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'baron_kills',
          'color',
          'dragon_kills',
          'first_baron',
          'first_blood',
          'first_dragon',
          'first_herald',
          'first_inhibitor',
          'first_tower',
          'gold_earned',
          'herald_kill',
          'inhibitor_kills',
          'team_id',
          'team_kills',
          'tower_kills',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Team's data for a Game", jsonSchemaDeprecated: false })

export type BettingLoLGameTeamSchema = Schema.Schema.Type<typeof BettingLoLGameTeamSchema>

export const BettingLoLGameTeamsSchema = Schema.Array(BettingLoLGameTeamSchema)

export type BettingLoLGameTeamsSchema = Schema.Schema.Type<typeof BettingLoLGameTeamsSchema>

export const BettingGameTeamsSchema = Schema.Union([BettingLoLGameTeamsSchema])

export type BettingGameTeamsSchema = Schema.Schema.Type<typeof BettingGameTeamsSchema>

export const BettingLoLGameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_teams: Schema.NullOr(BettingGameTeamsSchema).annotate({ jsonSchemaDeprecated: false }),
    id: LoLGameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'game_teams',
          'id',
          'length',
          'match_id',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingLoLGameSchema = Schema.Schema.Type<typeof BettingLoLGameSchema>

export const BettingOwGameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: OwGameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'id',
          'length',
          'match_id',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingOwGameSchema = Schema.Schema.Type<typeof BettingOwGameSchema>

export const BettingPUBGGameSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(GameBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: Schema.NullOr(GameEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: PUBGGameIDSchema,
    length: Schema.NullOr(GameLengthSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: Schema.NullOr(GameVideoUrlSchema).annotate({ jsonSchemaDeprecated: false }),
    winner: GameWinnerSchema,
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'complete',
          'detailed_stats',
          'end_at',
          'finished',
          'forfeit',
          'id',
          'length',
          'match_id',
          'position',
          'status',
          'video_url',
          'winner',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingPUBGGameSchema = Schema.Schema.Type<typeof BettingPUBGGameSchema>

export const BettingGameSchema = Schema.Union([
  BettingCSGOGameSchema,
  BettingDota2GameSchema,
  BettingLoLGameSchema,
  BettingOwGameSchema,
  BettingPUBGGameSchema,
])

export type BettingGameSchema = Schema.Schema.Type<typeof BettingGameSchema>

export const BettingGamesSchema = Schema.Array(BettingGameSchema)

export type BettingGamesSchema = Schema.Schema.Type<typeof BettingGamesSchema>

export const BlueprintIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type BlueprintIDSchema = Schema.Schema.Type<typeof BlueprintIDSchema>

export const BlueprintNameSchema = Schema.String

export type BlueprintNameSchema = Schema.Schema.Type<typeof BlueprintNameSchema>

export const BettingGroupSchema = Schema.StructWithRest(
  Schema.Struct({ id: BlueprintIDSchema, name: BlueprintNameSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ jsonSchemaDeprecated: true })

export type BettingGroupSchema = Schema.Schema.Type<typeof BettingGroupSchema>

export const LeagueVideogameFortniteSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(21),
    name: Schema.Literal('Fortnite'),
    slug: Schema.Literal('fortnite'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current_version', 'id', 'name', 'slug'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LeagueVideogameFortniteSchema = Schema.Schema.Type<typeof LeagueVideogameFortniteSchema>

export const BettingLeagueVideogameSchema = Schema.Union([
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

export type BettingLeagueVideogameSchema = Schema.Schema.Type<typeof BettingLeagueVideogameSchema>

export const BettingLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: LeagueIDSchema,
    image_url: Schema.NullOr(LeagueImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: Schema.NullOr(LeagueURLSchema).annotate({ jsonSchemaDeprecated: false }),
    videogame: BettingLeagueVideogameSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'image_url', 'modified_at', 'name', 'series', 'slug', 'url', 'videogame'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingLeagueSchema = Schema.Schema.Type<typeof BettingLeagueSchema>

export const BettingLeaguesSchema = Schema.Array(BettingLeagueSchema)

export type BettingLeaguesSchema = Schema.Schema.Type<typeof BettingLeaguesSchema>

export const BlueprintSchema = Schema.StructWithRest(
  Schema.Struct({ id: BlueprintIDSchema, name: BlueprintNameSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BlueprintSchema = Schema.Schema.Type<typeof BlueprintSchema>

export const MatchBookableSchema = Schema.Boolean.annotate({
  description: 'Whether match can be booked',
})

export type MatchBookableSchema = Schema.Schema.Type<typeof MatchBookableSchema>

export const MatchBookedSchema = Schema.Boolean.annotate({
  description: 'Whether match has been booked',
})

export type MatchBookedSchema = Schema.Schema.Type<typeof MatchBookedSchema>

export const MatchLiveAvailableSchema = Schema.Boolean.annotate({
  description: 'Whether live is available',
})

export type MatchLiveAvailableSchema = Schema.Schema.Type<typeof MatchLiveAvailableSchema>

export const MarketsCreatedSchema = Schema.Boolean.annotate({
  description: 'Whether markets has been created',
})

export type MarketsCreatedSchema = Schema.Schema.Type<typeof MarketsCreatedSchema>

export const MarketsUpdatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MarketsUpdatedAtSchema = Schema.Schema.Type<typeof MarketsUpdatedAtSchema>

export const MatchPandaScoreReviewedSchema = Schema.Boolean.annotate({
  description: 'Whether PandaScore reviewed the match',
})

export type MatchPandaScoreReviewedSchema = Schema.Schema.Type<typeof MatchPandaScoreReviewedSchema>

export const MatchSettledSchema = Schema.Boolean.annotate({
  description: 'Whether match has been settled',
})

export type MatchSettledSchema = Schema.Schema.Type<typeof MatchSettledSchema>

export const BettingMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    betting_group: Schema.NullOr(BettingGroupSchema).annotate({ jsonSchemaDeprecated: false }),
    blueprint: Schema.NullOr(BlueprintSchema).annotate({ jsonSchemaDeprecated: false }),
    bookable: MatchBookableSchema,
    booked: MatchBookedSchema,
    live_available: MatchLiveAvailableSchema,
    markets_created: MarketsCreatedSchema,
    markets_updated_at: MarketsUpdatedAtSchema,
    pandascore_reviewed: MatchPandaScoreReviewedSchema,
    settled: MatchSettledSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'betting_group',
          'blueprint',
          'bookable',
          'booked',
          'live_available',
          'markets_created',
          'markets_updated_at',
          'pandascore_reviewed',
          'settled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingMetadataSchema = Schema.Schema.Type<typeof BettingMetadataSchema>

export const BettingSerieSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(SerieBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    description: Schema.NullOr(SerieDescriptionSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(SerieEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    league_image_url: Schema.NullOr(LeagueImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    league_name: LeagueNameSchema,
    modified_at: SerieModifiedAtSchema,
    name: Schema.NullOr(SerieNameSchema).annotate({ jsonSchemaDeprecated: false }),
    season: Schema.NullOr(SerieSeasonSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: SerieSlugSchema,
    tier: Schema.NullOr(SerieTierSchema).annotate({ jsonSchemaDeprecated: false }),
    videogame: CurrentVideogameSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
    year: SerieYearSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'description',
          'end_at',
          'full_name',
          'id',
          'league_id',
          'league_image_url',
          'league_name',
          'modified_at',
          'name',
          'season',
          'slug',
          'tier',
          'videogame',
          'winner_id',
          'winner_type',
          'year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingSerieSchema = Schema.Schema.Type<typeof BettingSerieSchema>

export const BettingMatchStatusSchema = Schema.Literals([
  'canceled',
  'finished',
  'live',
  'not_booked',
  'pending',
  'postponed',
  'pre_match',
  'settled',
])

export type BettingMatchStatusSchema = Schema.Schema.Type<typeof BettingMatchStatusSchema>

export const BettingMatchSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(MatchBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    betting_metadata: BettingMetadataSchema,
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: Schema.NullOr(MatchEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    games: BettingGamesSchema,
    id: MatchIDSchema,
    league: Schema.NullOr(BettingLeagueSchema).annotate({ jsonSchemaDeprecated: false }),
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: Schema.NullOr(MatchEmbedLiveVideoURLDeprecatedSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: Schema.NullOr(MatchOfficialStreamURLSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: Schema.NullOr(MatchOriginalScheduledAtSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    rescheduled: Schema.NullOr(MatchIsRescheduledSchema).annotate({ jsonSchemaDeprecated: false }),
    results: MatchResultsSchema,
    scheduled_at: Schema.NullOr(MatchScheduledAtSchema).annotate({ jsonSchemaDeprecated: false }),
    serie: Schema.NullOr(BettingSerieSchema).annotate({ jsonSchemaDeprecated: false }),
    serie_id: SerieIDSchema,
    slug: Schema.NullOr(MatchSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    status: BettingMatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BettingBaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: Schema.NullOr(ShortVideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    winner: Schema.NullOr(BaseOpponentSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'betting_metadata',
          'detailed_stats',
          'draw',
          'end_at',
          'forfeit',
          'game_advantage',
          'games',
          'id',
          'league',
          'league_id',
          'live',
          'live_embed_url',
          'match_type',
          'modified_at',
          'name',
          'number_of_games',
          'official_stream_url',
          'opponents',
          'original_scheduled_at',
          'rescheduled',
          'results',
          'scheduled_at',
          'serie',
          'serie_id',
          'slug',
          'status',
          'streams',
          'streams_list',
          'tournament',
          'tournament_id',
          'videogame',
          'videogame_version',
          'winner',
          'winner_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingMatchSchema = Schema.Schema.Type<typeof BettingMatchSchema>

export const BettingMatchesSchema = Schema.Array(BettingMatchSchema)

export type BettingMatchesSchema = Schema.Schema.Type<typeof BettingMatchesSchema>

export const MarketIDSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type MarketIDSchema = Schema.Schema.Type<typeof MarketIDSchema>

export const MarketLineSchema = Schema.String

export type MarketLineSchema = Schema.Schema.Type<typeof MarketLineSchema>

export const MarketMarginSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))

export type MarketMarginSchema = Schema.Schema.Type<typeof MarketMarginSchema>

export const MarketNameSchema = Schema.String

export type MarketNameSchema = Schema.Schema.Type<typeof MarketNameSchema>

export const SelectionLineSchema = Schema.String

export type SelectionLineSchema = Schema.Schema.Type<typeof SelectionLineSchema>

export const SelectionNameSchema = Schema.String

export type SelectionNameSchema = Schema.Schema.Type<typeof SelectionNameSchema>

export const SelectionPositionSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type SelectionPositionSchema = Schema.Schema.Type<typeof SelectionPositionSchema>

export const SelectionProbabilitySchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
)

export type SelectionProbabilitySchema = Schema.Schema.Type<typeof SelectionProbabilitySchema>

export const SelectionProbabilityWithMarginSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
)

export type SelectionProbabilityWithMarginSchema = Schema.Schema.Type<
  typeof SelectionProbabilityWithMarginSchema
>

export const SelectionResultSchema = Schema.Literals(['lose', 'void', 'win'])

export type SelectionResultSchema = Schema.Schema.Type<typeof SelectionResultSchema>

export const SelectionTemplateSchema = Schema.String

export type SelectionTemplateSchema = Schema.Schema.Type<typeof SelectionTemplateSchema>

export const MarketSelectionSchema = Schema.StructWithRest(
  Schema.Struct({
    line: Schema.NullOr(SelectionLineSchema).annotate({ jsonSchemaDeprecated: false }),
    name: SelectionNameSchema,
    participant_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    participant_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
    position: SelectionPositionSchema,
    probability: SelectionProbabilitySchema,
    probability_with_margin: SelectionProbabilityWithMarginSchema,
    result: Schema.NullOr(SelectionResultSchema).annotate({ jsonSchemaDeprecated: false }),
    template: SelectionTemplateSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line',
          'name',
          'participant_id',
          'participant_type',
          'position',
          'probability',
          'probability_with_margin',
          'result',
          'template',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MarketSelectionSchema = Schema.Schema.Type<typeof MarketSelectionSchema>

export const MarketSelectionsSchema = Schema.Array(MarketSelectionSchema)

export type MarketSelectionsSchema = Schema.Schema.Type<typeof MarketSelectionsSchema>

export const MarketStatusSchema = Schema.Literals(['deactivated', 'new', 'settled', 'suspended'])

export type MarketStatusSchema = Schema.Schema.Type<typeof MarketStatusSchema>

export const MarketTemplateSchema = Schema.String

export type MarketTemplateSchema = Schema.Schema.Type<typeof MarketTemplateSchema>

export const MarketSchema = Schema.StructWithRest(
  Schema.Struct({
    id: MarketIDSchema,
    line: Schema.NullOr(MarketLineSchema).annotate({ jsonSchemaDeprecated: false }),
    margin: MarketMarginSchema,
    name: MarketNameSchema,
    participant_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    participant_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
    selections: MarketSelectionsSchema,
    status: MarketStatusSchema,
    template: MarketTemplateSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'line',
          'margin',
          'name',
          'participant_id',
          'participant_type',
          'selections',
          'status',
          'template',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MarketSchema = Schema.Schema.Type<typeof MarketSchema>

export const MarketsSchema = Schema.Array(MarketSchema)

export type MarketsSchema = Schema.Schema.Type<typeof MarketsSchema>

export const MatchMarketGameSchema = Schema.StructWithRest(
  Schema.Struct({ id: GameIDSchema, markets: MarketsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'markets'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchMarketGameSchema = Schema.Schema.Type<typeof MatchMarketGameSchema>

export const MatchMarketGamesSchema = Schema.Array(MatchMarketGameSchema)

export type MatchMarketGamesSchema = Schema.Schema.Type<typeof MatchMarketGamesSchema>

export const MatchMarketsSchema = Schema.StructWithRest(
  Schema.Struct({ games: MatchMarketGamesSchema, id: MatchIDSchema, markets: MarketsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['games', 'id', 'markets'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchMarketsSchema = Schema.Schema.Type<typeof MatchMarketsSchema>

export const BettingMatchesMarketsSchema = Schema.Array(MatchMarketsSchema)

export type BettingMatchesMarketsSchema = Schema.Schema.Type<typeof BettingMatchesMarketsSchema>

export const BettingSeriesSchema = Schema.Array(BettingSerieSchema)

export type BettingSeriesSchema = Schema.Schema.Type<typeof BettingSeriesSchema>

export const BettingTournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(TournamentBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(TournamentEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    id: TournamentIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: Schema.NullOr(TournamentPrizepoolSchema).annotate({ jsonSchemaDeprecated: false }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    videogame: CurrentVideogameSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'end_at',
          'id',
          'live_supported',
          'modified_at',
          'name',
          'prizepool',
          'serie_id',
          'slug',
          'videogame',
          'winner_id',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BettingTournamentSchema = Schema.Schema.Type<typeof BettingTournamentSchema>

export const BettingTournamentsSchema = Schema.Array(BettingTournamentSchema)

export type BettingTournamentsSchema = Schema.Schema.Type<typeof BettingTournamentsSchema>

export const PreviousMatchTypeSchema = Schema.Literals(['loser', 'winner'])

export type PreviousMatchTypeSchema = Schema.Schema.Type<typeof PreviousMatchTypeSchema>

export const PreviousMatchSchema = Schema.StructWithRest(
  Schema.Struct({ match_id: MatchIDSchema, type: PreviousMatchTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['match_id', 'type'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type PreviousMatchSchema = Schema.Schema.Type<typeof PreviousMatchSchema>

export const PreviousMatchesSchema = Schema.Array(PreviousMatchSchema)

export type PreviousMatchesSchema = Schema.Schema.Type<typeof PreviousMatchesSchema>

export const BracketSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(MatchBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: Schema.NullOr(MatchEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    games: GamesSchema,
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: Schema.NullOr(MatchEmbedLiveVideoURLDeprecatedSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: Schema.NullOr(MatchOfficialStreamURLSchema).annotate({
      jsonSchemaDeprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: Schema.NullOr(MatchOriginalScheduledAtSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    previous_matches: PreviousMatchesSchema,
    scheduled_at: Schema.NullOr(MatchScheduledAtSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: Schema.NullOr(MatchSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'detailed_stats',
          'draw',
          'end_at',
          'forfeit',
          'game_advantage',
          'games',
          'id',
          'live',
          'live_embed_url',
          'match_type',
          'modified_at',
          'name',
          'number_of_games',
          'official_stream_url',
          'opponents',
          'original_scheduled_at',
          'previous_matches',
          'scheduled_at',
          'slug',
          'status',
          'streams',
          'streams_list',
          'tournament_id',
          'winner_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BracketSchema = Schema.Schema.Type<typeof BracketSchema>

export const StandingRankSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type StandingRankSchema = Schema.Schema.Type<typeof StandingRankSchema>

export const BracketStandingSchema = Schema.StructWithRest(
  Schema.Struct({ last_match: BaseMatchSchema, rank: StandingRankSchema, team: BaseTeamSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['last_match', 'rank', 'team'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type BracketStandingSchema = Schema.Schema.Type<typeof BracketStandingSchema>

export const BracketsSchema = Schema.Array(BracketSchema)

export type BracketsSchema = Schema.Schema.Type<typeof BracketsSchema>

export const CSGOWeaponIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type CSGOWeaponIDSchema = Schema.Schema.Type<typeof CSGOWeaponIDSchema>

export const CSGOWeaponSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type CSGOWeaponSlugSchema = Schema.Schema.Type<typeof CSGOWeaponSlugSchema>

export const CSGOWeaponIDOrSlugSchema = Schema.Union([
  CSGOWeaponIDSchema,
  CSGOWeaponSlugSchema,
]).annotate({ description: 'For Counter Strike: Global Offensive: a weapon ID or slug' })

export type CSGOWeaponIDOrSlugSchema = Schema.Schema.Type<typeof CSGOWeaponIDOrSlugSchema>

export const DeletionIncidentChangeTypeSchema = Schema.Literal('deletion')

export type DeletionIncidentChangeTypeSchema = Schema.Schema.Type<
  typeof DeletionIncidentChangeTypeSchema
>

export const IncidentDeletedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type IncidentDeletedAtSchema = Schema.Schema.Type<typeof IncidentDeletedAtSchema>

export const IncidentDeletionReasonReplacedSchema = Schema.String.check(
  Schema.isPattern(/^Replaced by (serie|tournament) [0-9]+$/),
).annotate({ description: 'The entity has been replaced with another one of another type.' })

export type IncidentDeletionReasonReplacedSchema = Schema.Schema.Type<
  typeof IncidentDeletionReasonReplacedSchema
>

export const IncidentDeletionReasonMergedSchema = Schema.String.check(
  Schema.isPattern(/^Merged with [0-9]+$/),
).annotate({ description: 'The entity has been merged with another one of the same type.' })

export type IncidentDeletionReasonMergedSchema = Schema.Schema.Type<
  typeof IncidentDeletionReasonMergedSchema
>

export const IncidentDeletionReasonDeletedSchema = Schema.Literal('Model deleted').annotate({
  description: 'The entity no longer exists.',
})

export type IncidentDeletionReasonDeletedSchema = Schema.Schema.Type<
  typeof IncidentDeletionReasonDeletedSchema
>

export const IncidentDeletionReasonSchema = Schema.Union([
  IncidentDeletionReasonReplacedSchema,
  IncidentDeletionReasonMergedSchema,
  IncidentDeletionReasonDeletedSchema,
])

export type IncidentDeletionReasonSchema = Schema.Schema.Type<typeof IncidentDeletionReasonSchema>

export const DeletionObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    deleted_at: IncidentDeletedAtSchema,
    reason: IncidentDeletionReasonSchema,
    videogame_id: VideogameIDSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deleted_at', 'reason', 'videogame_id'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type DeletionObjectSchema = Schema.Schema.Type<typeof DeletionObjectSchema>

export const IncidentTypeSchema = Schema.Literals([
  'league',
  'match',
  'player',
  'serie',
  'team',
  'tournament',
])

export type IncidentTypeSchema = Schema.Schema.Type<typeof IncidentTypeSchema>

export const DeletionIncidentSchema = Schema.StructWithRest(
  Schema.Struct({
    change_type: DeletionIncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: DeletionObjectSchema,
    type: IncidentTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change_type', 'id', 'modified_at', 'object', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type DeletionIncidentSchema = Schema.Schema.Type<typeof DeletionIncidentSchema>

export const IncidentSchema = Schema.Union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
  DeletionIncidentSchema,
])

export type IncidentSchema = Schema.Schema.Type<typeof IncidentSchema>

export const ChangeIncidentsSchema = Schema.Array(IncidentSchema)

export type ChangeIncidentsSchema = Schema.Schema.Type<typeof ChangeIncidentsSchema>

export const DeletionIncidentsSchema = Schema.Array(DeletionIncidentSchema)

export type DeletionIncidentsSchema = Schema.Schema.Type<typeof DeletionIncidentsSchema>

export const Dota2AbilityIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type Dota2AbilityIDSchema = Schema.Schema.Type<typeof Dota2AbilityIDSchema>

export const Dota2AbilitySlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type Dota2AbilitySlugSchema = Schema.Schema.Type<typeof Dota2AbilitySlugSchema>

export const Dota2AbilityIDOrSlugSchema = Schema.Union([
  Dota2AbilityIDSchema,
  Dota2AbilitySlugSchema,
]).annotate({ description: 'For Dota 2: an ability ID or slug' })

export type Dota2AbilityIDOrSlugSchema = Schema.Schema.Type<typeof Dota2AbilityIDOrSlugSchema>

export const Dota2HeroIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type Dota2HeroIDSchema = Schema.Schema.Type<typeof Dota2HeroIDSchema>

export const Dota2HeroSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type Dota2HeroSlugSchema = Schema.Schema.Type<typeof Dota2HeroSlugSchema>

export const Dota2HeroIDOrSlugSchema = Schema.Union([
  Dota2HeroIDSchema,
  Dota2HeroSlugSchema,
]).annotate({ description: 'For Dota 2: a hero ID or slug' })

export type Dota2HeroIDOrSlugSchema = Schema.Schema.Type<typeof Dota2HeroIDOrSlugSchema>

export const Dota2ItemIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type Dota2ItemIDSchema = Schema.Schema.Type<typeof Dota2ItemIDSchema>

export const Dota2ItemSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type Dota2ItemSlugSchema = Schema.Schema.Type<typeof Dota2ItemSlugSchema>

export const Dota2ItemIDOrSlugSchema = Schema.Union([
  Dota2ItemIDSchema,
  Dota2ItemSlugSchema,
]).annotate({ description: 'For Dota 2: an item ID or slug' })

export type Dota2ItemIDOrSlugSchema = Schema.Schema.Type<typeof Dota2ItemIDOrSlugSchema>

export const EsportLoLSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(1),
    name: Schema.Literal('LoL'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('league-of-legends'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportLoLSchema = Schema.Schema.Type<typeof EsportLoLSchema>

export const EsportCSGOSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(3),
    name: Schema.Literal('CS:GO'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('cs-go'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportCSGOSchema = Schema.Schema.Type<typeof EsportCSGOSchema>

export const EsportDota2Schema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(4),
    name: Schema.Literal('Dota 2'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('dota-2'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportDota2Schema = Schema.Schema.Type<typeof EsportDota2Schema>

export const EsportOverwatchSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(14),
    name: Schema.Literal('Overwatch'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('ow'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportOverwatchSchema = Schema.Schema.Type<typeof EsportOverwatchSchema>

export const EsportPUBGSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(20),
    name: Schema.Literal('PUBG'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('pubg'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportPUBGSchema = Schema.Schema.Type<typeof EsportPUBGSchema>

export const EsportFortniteSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(21),
    name: Schema.Literal('Fortnite'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('fortnite'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportFortniteSchema = Schema.Schema.Type<typeof EsportFortniteSchema>

export const EsportRocketLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(22),
    name: Schema.Literal('Rocket League'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('rl'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportRocketLeagueSchema = Schema.Schema.Type<typeof EsportRocketLeagueSchema>

export const EsportCodmwSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(23),
    name: Schema.Literal('Call of Duty'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('cod-mw'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportCodmwSchema = Schema.Schema.Type<typeof EsportCodmwSchema>

export const EsportR6siegeSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(24),
    name: Schema.Literal('Rainbow 6 Siege'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('r6-siege'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportR6siegeSchema = Schema.Schema.Type<typeof EsportR6siegeSchema>

export const EsportFifaSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(25),
    name: Schema.Literal('FIFA'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('fifa'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportFifaSchema = Schema.Schema.Type<typeof EsportFifaSchema>

export const EsportValorantSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(26),
    name: Schema.Literal('Valorant'),
    series: BettingSeriesSchema,
    slug: Schema.Literal('valorant'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'name', 'series', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type EsportValorantSchema = Schema.Schema.Type<typeof EsportValorantSchema>

export const EsportSchema = Schema.Union([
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

export type EsportSchema = Schema.Schema.Type<typeof EsportSchema>

export const EsportsSchema = Schema.Array(EsportSchema)

export type EsportsSchema = Schema.Schema.Type<typeof EsportsSchema>

export const EventBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type EventBeginAtSchema = Schema.Schema.Type<typeof EventBeginAtSchema>

export const EventEndAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type EventEndAtSchema = Schema.Schema.Type<typeof EventEndAtSchema>

export const EventIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({ jsonSchemaDeprecated: true })

export type EventIDSchema = Schema.Schema.Type<typeof EventIDSchema>

export const EventIsActiveSchema = Schema.Boolean.annotate({
  description: 'Whether event is active',
})

export type EventIsActiveSchema = Schema.Schema.Type<typeof EventIsActiveSchema>

export const EventStreamURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)

export type EventStreamURLSchema = Schema.Schema.Type<typeof EventStreamURLSchema>

export const StandingLossesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type StandingLossesSchema = Schema.Schema.Type<typeof StandingLossesSchema>

export const StandingTiesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({ description: 'Only present if ties occured during the tournament' })

export type StandingTiesSchema = Schema.Schema.Type<typeof StandingTiesSchema>

export const MatchCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type MatchCountSchema = Schema.Schema.Type<typeof MatchCountSchema>

export const GroupStandingSchema = Schema.StructWithRest(
  Schema.Struct({
    losses: StandingLossesSchema,
    rank: StandingRankSchema,
    team: BaseTeamSchema,
    ties: Schema.optionalKey(StandingTiesSchema),
    total: MatchCountSchema,
    wins: MatchCountSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['losses', 'rank', 'team', 'ties', 'total', 'wins'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type GroupStandingSchema = Schema.Schema.Type<typeof GroupStandingSchema>

export const IncidentsSchema = Schema.Array(IncidentSchema)

export type IncidentsSchema = Schema.Schema.Type<typeof IncidentsSchema>

export const LeagueIDOrSlugSchema = Schema.Union([LeagueIDSchema, LeagueSlugSchema]).annotate({
  description: 'A league ID or slug',
})

export type LeagueIDOrSlugSchema = Schema.Schema.Type<typeof LeagueIDOrSlugSchema>

export const LeaguesSchema = Schema.Array(LeagueSchema)

export type LeaguesSchema = Schema.Schema.Type<typeof LeaguesSchema>

export const LiveBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type LiveBeginAtSchema = Schema.Schema.Type<typeof LiveBeginAtSchema>

export const LiveExpectedBeginAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type LiveExpectedBeginAtSchema = Schema.Schema.Type<typeof LiveExpectedBeginAtSchema>

export const LiveLastActiveSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'Timestamp in milliseconds (since January 1, 1970 00:00:00 UTC)' })

export type LiveLastActiveSchema = Schema.Schema.Type<typeof LiveLastActiveSchema>

export const LiveIsOpenSchema = Schema.Boolean.annotate({ description: 'Whether live is open' })

export type LiveIsOpenSchema = Schema.Schema.Type<typeof LiveIsOpenSchema>

export const LiveTypeSchema = Schema.Literals(['events', 'frames'])

export type LiveTypeSchema = Schema.Schema.Type<typeof LiveTypeSchema>

export const LiveUrlSchema = Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))

export type LiveUrlSchema = Schema.Schema.Type<typeof LiveUrlSchema>

export const LiveEndpointSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(LiveBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    expected_begin_at: Schema.NullOr(LiveExpectedBeginAtSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    last_active: Schema.NullOr(LiveLastActiveSchema).annotate({ jsonSchemaDeprecated: false }),
    match_id: MatchIDSchema,
    open: LiveIsOpenSchema,
    type: LiveTypeSchema,
    url: LiveUrlSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'expected_begin_at',
          'last_active',
          'match_id',
          'open',
          'type',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LiveEndpointSchema = Schema.Schema.Type<typeof LiveEndpointSchema>

export const LiveEndpointsSchema = Schema.Array(LiveEndpointSchema)

export type LiveEndpointsSchema = Schema.Schema.Type<typeof LiveEndpointsSchema>

export const VideogameSlugSchema = Schema.Literals([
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
]).annotate({ description: 'A videogame slug' })

export type VideogameSlugSchema = Schema.Schema.Type<typeof VideogameSlugSchema>

export const LiveEventSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(EventBeginAtSchema).annotate({ jsonSchemaDeprecated: true }),
    end_at: Schema.NullOr(EventEndAtSchema).annotate({ jsonSchemaDeprecated: true }),
    game: VideogameSlugSchema,
    id: EventIDSchema,
    is_active: EventIsActiveSchema,
    stream_url: Schema.NullOr(EventStreamURLSchema).annotate({ jsonSchemaDeprecated: false }),
    tournament_id: TournamentIDSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['begin_at', 'end_at', 'game', 'id', 'is_active', 'stream_url', 'tournament_id'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LiveEventSchema = Schema.Schema.Type<typeof LiveEventSchema>

export const LiveSchema = Schema.StructWithRest(
  Schema.Struct({
    endpoints: LiveEndpointsSchema,
    event: Schema.NullOr(LiveEventSchema).annotate({ jsonSchemaDeprecated: true }),
    match: MatchSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endpoints', 'event', 'match'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type LiveSchema = Schema.Schema.Type<typeof LiveSchema>

export const LivesSchema = Schema.Array(LiveSchema)

export type LivesSchema = Schema.Schema.Type<typeof LivesSchema>

export const LoLChampionIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type LoLChampionIDSchema = Schema.Schema.Type<typeof LoLChampionIDSchema>

export const LoLItemIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type LoLItemIDSchema = Schema.Schema.Type<typeof LoLItemIDSchema>

export const LoLMasteryIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type LoLMasteryIDSchema = Schema.Schema.Type<typeof LoLMasteryIDSchema>

export const LoLRuneIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type LoLRuneIDSchema = Schema.Schema.Type<typeof LoLRuneIDSchema>

export const LoLSpellIDSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type LoLSpellIDSchema = Schema.Schema.Type<typeof LoLSpellIDSchema>

export const LoLVersionNameSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)

export type LoLVersionNameSchema = Schema.Schema.Type<typeof LoLVersionNameSchema>

export const MatchIDOrSlugSchema = Schema.Union([MatchIDSchema, MatchSlugSchema]).annotate({
  description: 'A match ID or slug',
})

export type MatchIDOrSlugSchema = Schema.Schema.Type<typeof MatchIDOrSlugSchema>

export const MatchOpponentBasePlayerSchema = Schema.StructWithRest(
  Schema.Struct({
    birth_year: Schema.NullOr(PlayerBirthYearSchema).annotate({ jsonSchemaDeprecated: false }),
    birthday: Schema.NullOr(PlayerBirthdaySchema).annotate({ jsonSchemaDeprecated: false }),
    current_videogame: CurrentVideogameSchema,
    first_name: Schema.NullOr(PlayerFirstNameSchema).annotate({ jsonSchemaDeprecated: false }),
    hometown: Schema.NullOr(PlayerHometownSchema).annotate({ jsonSchemaDeprecated: false }),
    id: PlayerIDSchema,
    image_url: Schema.NullOr(PlayerImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    last_name: Schema.NullOr(PlayerLastNameSchema).annotate({ jsonSchemaDeprecated: false }),
    name: PlayerNameSchema,
    nationality: Schema.NullOr(PlayerNationalitySchema).annotate({ jsonSchemaDeprecated: false }),
    role: Schema.NullOr(PlayerRoleSlugSchema).annotate({ jsonSchemaDeprecated: false }),
    slug: Schema.NullOr(PlayerSlugSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'birth_year',
          'birthday',
          'current_videogame',
          'first_name',
          'hometown',
          'id',
          'image_url',
          'last_name',
          'name',
          'nationality',
          'role',
          'slug',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchOpponentBasePlayerSchema = Schema.Schema.Type<typeof MatchOpponentBasePlayerSchema>

export const MatchOpponentBasePlayersSchema = Schema.Array(MatchOpponentBasePlayerSchema).annotate({
  description: 'A list of players',
})

export type MatchOpponentBasePlayersSchema = Schema.Schema.Type<
  typeof MatchOpponentBasePlayersSchema
>

export const OpponentTypeTeamSchema = Schema.Literal('Team')

export type OpponentTypeTeamSchema = Schema.Schema.Type<typeof OpponentTypeTeamSchema>

export const TeamsSchema = Schema.Array(TeamSchema).annotate({ description: 'A list of teams' })

export type TeamsSchema = Schema.Schema.Type<typeof TeamsSchema>

export const MatchTeamOpponentsObjectSchema = Schema.StructWithRest(
  Schema.Struct({ opponent_type: OpponentTypeTeamSchema, opponents: TeamsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opponent_type', 'opponents'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchTeamOpponentsObjectSchema = Schema.Schema.Type<
  typeof MatchTeamOpponentsObjectSchema
>

export const OpponentTypePlayerSchema = Schema.Literal('Player')

export type OpponentTypePlayerSchema = Schema.Schema.Type<typeof OpponentTypePlayerSchema>

export const MatchPlayerOpponentsObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    opponent_type: OpponentTypePlayerSchema,
    opponents: MatchOpponentBasePlayersSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opponent_type', 'opponents'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type MatchPlayerOpponentsObjectSchema = Schema.Schema.Type<
  typeof MatchPlayerOpponentsObjectSchema
>

export const MatchOpponentsObjectSchema = Schema.Union([
  MatchTeamOpponentsObjectSchema,
  MatchPlayerOpponentsObjectSchema,
])

export type MatchOpponentsObjectSchema = Schema.Schema.Type<typeof MatchOpponentsObjectSchema>

export const MatchesSchema = Schema.Array(MatchSchema)

export type MatchesSchema = Schema.Schema.Type<typeof MatchesSchema>

export const OwHeroIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type OwHeroIDSchema = Schema.Schema.Type<typeof OwHeroIDSchema>

export const OwHeroSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type OwHeroSlugSchema = Schema.Schema.Type<typeof OwHeroSlugSchema>

export const OwHeroIDOrSlugSchema = Schema.Union([OwHeroIDSchema, OwHeroSlugSchema]).annotate({
  description: 'For Overwatch: a hero ID or slug',
})

export type OwHeroIDOrSlugSchema = Schema.Schema.Type<typeof OwHeroIDOrSlugSchema>

export const OwMapIDSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))

export type OwMapIDSchema = Schema.Schema.Type<typeof OwMapIDSchema>

export const OwMapSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)

export type OwMapSlugSchema = Schema.Schema.Type<typeof OwMapSlugSchema>

export const OwMapIDOrSlugSchema = Schema.Union([OwMapIDSchema, OwMapSlugSchema]).annotate({
  description: 'For Overwatch: a map ID or slug',
})

export type OwMapIDOrSlugSchema = Schema.Schema.Type<typeof OwMapIDOrSlugSchema>

export const PlayerIDOrSlugSchema = Schema.Union([PlayerIDSchema, PlayerSlugSchema]).annotate({
  description: 'A player ID or slug',
})

export type PlayerIDOrSlugSchema = Schema.Schema.Type<typeof PlayerIDOrSlugSchema>

export const PlayersSchema = Schema.Array(PlayerSchema)

export type PlayersSchema = Schema.Schema.Type<typeof PlayersSchema>

export const SerieIDOrSlugSchema = Schema.Union([SerieIDSchema, SerieSlugSchema]).annotate({
  description: 'A serie ID or slug',
})

export type SerieIDOrSlugSchema = Schema.Schema.Type<typeof SerieIDOrSlugSchema>

export const SeriesSchema = Schema.Array(SerieSchema)

export type SeriesSchema = Schema.Schema.Type<typeof SeriesSchema>

export const ShortTournamentSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.NullOr(TournamentBeginAtSchema).annotate({ jsonSchemaDeprecated: false }),
    end_at: Schema.NullOr(TournamentEndAtSchema).annotate({ jsonSchemaDeprecated: false }),
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: Schema.NullOr(TournamentPrizepoolSchema).annotate({ jsonSchemaDeprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: Schema.NullOr(OpponentIDSchema).annotate({ jsonSchemaDeprecated: false }),
    winner_type: Schema.NullOr(OpponentTypeSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'begin_at',
          'end_at',
          'id',
          'league',
          'league_id',
          'live_supported',
          'matches',
          'modified_at',
          'name',
          'prizepool',
          'serie',
          'serie_id',
          'slug',
          'teams',
          'videogame',
          'winner_id',
          'winner_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type ShortTournamentSchema = Schema.Schema.Type<typeof ShortTournamentSchema>

export const ShortTournamentsSchema = Schema.Array(ShortTournamentSchema)

export type ShortTournamentsSchema = Schema.Schema.Type<typeof ShortTournamentsSchema>

export const ShortVideogameVersionsSchema = Schema.Array(ShortVideogameVersionSchema)

export type ShortVideogameVersionsSchema = Schema.Schema.Type<typeof ShortVideogameVersionsSchema>

export const StandingSchema = Schema.Union([BracketStandingSchema, GroupStandingSchema])

export type StandingSchema = Schema.Schema.Type<typeof StandingSchema>

export const StandingsSchema = Schema.Array(StandingSchema)

export type StandingsSchema = Schema.Schema.Type<typeof StandingsSchema>

export const TeamIDOrSlugSchema = Schema.Union([TeamIDSchema, TeamSlugSchema]).annotate({
  description: 'A team ID or slug',
})

export type TeamIDOrSlugSchema = Schema.Schema.Type<typeof TeamIDOrSlugSchema>

export const TournamentIDOrSlugSchema = Schema.Union([
  TournamentIDSchema,
  TournamentSlugSchema,
]).annotate({ description: 'A tournament ID or slug' })

export type TournamentIDOrSlugSchema = Schema.Schema.Type<typeof TournamentIDOrSlugSchema>

export const TournamentPlayerRostersSchema = Schema.StructWithRest(
  Schema.Struct({ rosters: PlayersSchema, type: OpponentTypePlayerSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rosters', 'type'].includes(key)),
    ),
  )
  .annotate({
    description: 'Rosters for a tournament with player participants',
    jsonSchemaDeprecated: false,
  })

export type TournamentPlayerRostersSchema = Schema.Schema.Type<typeof TournamentPlayerRostersSchema>

export const TournamentTeamRostersSchema = Schema.StructWithRest(
  Schema.Struct({ rosters: TeamsSchema, type: OpponentTypeTeamSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rosters', 'type'].includes(key)),
    ),
  )
  .annotate({
    description: 'Rosters for a tournament with team participants',
    jsonSchemaDeprecated: false,
  })

export type TournamentTeamRostersSchema = Schema.Schema.Type<typeof TournamentTeamRostersSchema>

export const TournamentRostersSchema = Schema.Union([
  TournamentTeamRostersSchema,
  TournamentPlayerRostersSchema,
])

export type TournamentRostersSchema = Schema.Schema.Type<typeof TournamentRostersSchema>

export const VideogameLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: LeagueIDSchema,
    image_url: Schema.NullOr(LeagueImageURLSchema).annotate({ jsonSchemaDeprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: Schema.NullOr(LeagueURLSchema).annotate({ jsonSchemaDeprecated: false }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'image_url', 'modified_at', 'name', 'series', 'slug', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameLeagueSchema = Schema.Schema.Type<typeof VideogameLeagueSchema>

export const VideogameLeaguesSchema = Schema.Array(VideogameLeagueSchema)

export type VideogameLeaguesSchema = Schema.Schema.Type<typeof VideogameLeaguesSchema>

export const VideogameLoLSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(1),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('LoL'),
    slug: Schema.Literal('league-of-legends'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameLoLSchema = Schema.Schema.Type<typeof VideogameLoLSchema>

export const VideogameCSGOSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(3),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('CS:GO'),
    slug: Schema.Literal('cs-go'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameCSGOSchema = Schema.Schema.Type<typeof VideogameCSGOSchema>

export const VideogameDota2Schema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(4),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Dota 2'),
    slug: Schema.Literal('dota-2'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameDota2Schema = Schema.Schema.Type<typeof VideogameDota2Schema>

export const VideogameOverwatchSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(14),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Overwatch'),
    slug: Schema.Literal('ow'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameOverwatchSchema = Schema.Schema.Type<typeof VideogameOverwatchSchema>

export const VideogamePUBGSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(20),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('PUBG'),
    slug: Schema.Literal('pubg'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogamePUBGSchema = Schema.Schema.Type<typeof VideogamePUBGSchema>

export const VideogameRocketLeagueSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(22),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Rocket League'),
    slug: Schema.Literal('rl'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameRocketLeagueSchema = Schema.Schema.Type<typeof VideogameRocketLeagueSchema>

export const VideogameCodmwSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(23),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Call of Duty'),
    slug: Schema.Literal('cod-mw'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameCodmwSchema = Schema.Schema.Type<typeof VideogameCodmwSchema>

export const VideogameR6siegeSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(24),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Rainbow 6 Siege'),
    slug: Schema.Literal('r6-siege'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameR6siegeSchema = Schema.Schema.Type<typeof VideogameR6siegeSchema>

export const VideogameFifaSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(25),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('FIFA'),
    slug: Schema.Literal('fifa'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameFifaSchema = Schema.Schema.Type<typeof VideogameFifaSchema>

export const VideogameValorantSchema = Schema.StructWithRest(
  Schema.Struct({
    current_version: Schema.NullOr(VideogameVersionSchema).annotate({
      jsonSchemaDeprecated: false,
    }),
    id: Schema.Literal(26),
    leagues: VideogameLeaguesSchema,
    name: Schema.Literal('Valorant'),
    slug: Schema.Literal('valorant'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current_version', 'id', 'leagues', 'name', 'slug'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaDeprecated: false })

export type VideogameValorantSchema = Schema.Schema.Type<typeof VideogameValorantSchema>

export const VideogameSchema = Schema.Union([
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

export type VideogameSchema = Schema.Schema.Type<typeof VideogameSchema>

export const VideogameIDOrSlugSchema = Schema.Union([
  VideogameIDSchema,
  VideogameSlugSchema,
]).annotate({ description: 'A videogame ID or slug' })

export type VideogameIDOrSlugSchema = Schema.Schema.Type<typeof VideogameIDOrSlugSchema>

export const VideogamesSchema = Schema.Array(VideogameSchema)

export type VideogamesSchema = Schema.Schema.Type<typeof VideogamesSchema>

export const FilterOverBracketsSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(Schema.Array(MatchBeginAtSchema).check(Schema.isMinLength(1))),
    detailed_stats: Schema.optionalKey(MatchDetailedStatsSchema),
    draw: Schema.optionalKey(MatchIsDrawSchema),
    end_at: Schema.optionalKey(Schema.Array(MatchEndAtSchema).check(Schema.isMinLength(1))),
    forfeit: Schema.optionalKey(MatchIsForfeitSchema),
    game_advantage: Schema.optionalKey(Schema.Array(OpponentIDSchema).check(Schema.isMinLength(1))),
    id: Schema.optionalKey(Schema.Array(MatchIDSchema).check(Schema.isMinLength(1))),
    live_embed_url: Schema.optionalKey(
      Schema.Array(MatchEmbedLiveVideoURLDeprecatedSchema).check(Schema.isMinLength(1)),
    ),
    match_type: Schema.optionalKey(Schema.Array(MatchTypeSchema).check(Schema.isMinLength(1))),
    modified_at: Schema.optionalKey(
      Schema.Array(MatchModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(MatchNameSchema).check(Schema.isMinLength(1))),
    number_of_games: Schema.optionalKey(Schema.Array(GameCountSchema).check(Schema.isMinLength(1))),
    official_stream_url: Schema.optionalKey(
      Schema.Array(MatchOfficialStreamURLSchema).check(Schema.isMinLength(1)),
    ),
    original_scheduled_at: Schema.optionalKey(
      Schema.Array(MatchOriginalScheduledAtSchema).check(Schema.isMinLength(1)),
    ),
    scheduled_at: Schema.optionalKey(
      Schema.Array(MatchScheduledAtSchema).check(Schema.isMinLength(1)),
    ),
    slug: Schema.optionalKey(Schema.Array(MatchSlugSchema).check(Schema.isMinLength(1))),
    status: Schema.optionalKey(Schema.Array(MatchStatusSchema).check(Schema.isMinLength(1))),
    tournament_id: Schema.optionalKey(
      Schema.Array(TournamentIDSchema).check(Schema.isMinLength(1)),
    ),
    winner_id: Schema.optionalKey(Schema.Array(OpponentIDSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'detailed_stats',
        'draw',
        'end_at',
        'forfeit',
        'game_advantage',
        'id',
        'live_embed_url',
        'match_type',
        'modified_at',
        'name',
        'number_of_games',
        'official_stream_url',
        'original_scheduled_at',
        'scheduled_at',
        'slug',
        'status',
        'tournament_id',
        'winner_id',
      ].includes(key),
    ),
  ),
)

export type FilterOverBracketsSchema = Schema.Schema.Type<typeof FilterOverBracketsSchema>

export const FilterOverLeaguesSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Array(LeagueIDSchema).check(Schema.isMinLength(1))),
    modified_at: Schema.optionalKey(
      Schema.Array(LeagueModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(LeagueNameSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(LeagueSlugSchema).check(Schema.isMinLength(1))),
    url: Schema.optionalKey(Schema.Array(LeagueURLSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'modified_at', 'name', 'slug', 'url'].includes(key)),
  ),
)

export type FilterOverLeaguesSchema = Schema.Schema.Type<typeof FilterOverLeaguesSchema>

export const FilterOverMatchesSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(Schema.Array(MatchBeginAtSchema).check(Schema.isMinLength(1))),
    detailed_stats: Schema.optionalKey(MatchDetailedStatsSchema),
    draw: Schema.optionalKey(MatchIsDrawSchema),
    end_at: Schema.optionalKey(Schema.Array(MatchEndAtSchema).check(Schema.isMinLength(1))),
    finished: Schema.optionalKey(Schema.Boolean),
    forfeit: Schema.optionalKey(MatchIsForfeitSchema),
    future: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Array(MatchIDSchema).check(Schema.isMinLength(1))),
    league_id: Schema.optionalKey(Schema.Array(LeagueIDSchema).check(Schema.isMinLength(1))),
    match_type: Schema.optionalKey(Schema.Array(MatchTypeSchema).check(Schema.isMinLength(1))),
    modified_at: Schema.optionalKey(
      Schema.Array(MatchModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(MatchNameSchema).check(Schema.isMinLength(1))),
    not_started: Schema.optionalKey(Schema.Boolean),
    number_of_games: Schema.optionalKey(Schema.Array(GameCountSchema).check(Schema.isMinLength(1))),
    opponent_id: Schema.optionalKey(Schema.Array(TeamIDOrSlugSchema).check(Schema.isMinLength(1))),
    past: Schema.optionalKey(Schema.Boolean),
    running: Schema.optionalKey(Schema.Boolean),
    scheduled_at: Schema.optionalKey(
      Schema.Array(MatchScheduledAtSchema).check(Schema.isMinLength(1)),
    ),
    serie_id: Schema.optionalKey(Schema.Array(SerieIDSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(MatchSlugSchema).check(Schema.isMinLength(1))),
    status: Schema.optionalKey(Schema.Array(MatchStatusSchema).check(Schema.isMinLength(1))),
    tournament_id: Schema.optionalKey(
      Schema.Array(TournamentIDSchema).check(Schema.isMinLength(1)),
    ),
    unscheduled: Schema.optionalKey(Schema.Boolean),
    videogame: Schema.optionalKey(
      Schema.Array(VideogameIDOrSlugSchema).check(Schema.isMinLength(1)),
    ),
    winner_id: Schema.optionalKey(Schema.Array(OpponentIDSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'detailed_stats',
        'draw',
        'end_at',
        'finished',
        'forfeit',
        'future',
        'id',
        'league_id',
        'match_type',
        'modified_at',
        'name',
        'not_started',
        'number_of_games',
        'opponent_id',
        'past',
        'running',
        'scheduled_at',
        'serie_id',
        'slug',
        'status',
        'tournament_id',
        'unscheduled',
        'videogame',
        'winner_id',
      ].includes(key),
    ),
  ),
)

export type FilterOverMatchesSchema = Schema.Schema.Type<typeof FilterOverMatchesSchema>

export const FilterOverPlayersSchema = Schema.StructWithRest(
  Schema.Struct({
    birth_year: Schema.optionalKey(
      Schema.Array(PlayerBirthYearSchema).check(Schema.isMinLength(1)),
    ),
    birthday: Schema.optionalKey(Schema.Array(PlayerBirthdaySchema).check(Schema.isMinLength(1))),
    first_name: Schema.optionalKey(
      Schema.Array(PlayerFirstNameSchema).check(Schema.isMinLength(1)),
    ),
    hometown: Schema.optionalKey(Schema.Array(PlayerHometownSchema).check(Schema.isMinLength(1))),
    id: Schema.optionalKey(Schema.Array(PlayerIDSchema).check(Schema.isMinLength(1))),
    last_name: Schema.optionalKey(Schema.Array(PlayerLastNameSchema).check(Schema.isMinLength(1))),
    name: Schema.optionalKey(Schema.Array(PlayerNameSchema).check(Schema.isMinLength(1))),
    nationality: Schema.optionalKey(
      Schema.Array(PlayerNationalitySchema).check(Schema.isMinLength(1)),
    ),
    role: Schema.optionalKey(Schema.Array(PlayerRoleSlugSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(PlayerSlugSchema).check(Schema.isMinLength(1))),
    team_id: Schema.optionalKey(Schema.Array(TeamIDSchema).check(Schema.isMinLength(1))),
    videogame_id: Schema.optionalKey(Schema.Array(VideogameIDSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'birth_year',
        'birthday',
        'first_name',
        'hometown',
        'id',
        'last_name',
        'name',
        'nationality',
        'role',
        'slug',
        'team_id',
        'videogame_id',
      ].includes(key),
    ),
  ),
)

export type FilterOverPlayersSchema = Schema.Schema.Type<typeof FilterOverPlayersSchema>

export const FilterOverSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(Schema.Array(SerieBeginAtSchema).check(Schema.isMinLength(1))),
    description: Schema.optionalKey(
      Schema.Array(SerieDescriptionSchema).check(Schema.isMinLength(1)),
    ),
    end_at: Schema.optionalKey(Schema.Array(SerieEndAtSchema).check(Schema.isMinLength(1))),
    id: Schema.optionalKey(Schema.Array(SerieIDSchema).check(Schema.isMinLength(1))),
    league_id: Schema.optionalKey(Schema.Array(LeagueIDSchema).check(Schema.isMinLength(1))),
    modified_at: Schema.optionalKey(
      Schema.Array(SerieModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(SerieNameSchema).check(Schema.isMinLength(1))),
    season: Schema.optionalKey(Schema.Array(SerieSeasonSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(SerieSlugSchema).check(Schema.isMinLength(1))),
    tier: Schema.optionalKey(Schema.Array(SerieTierSchema).check(Schema.isMinLength(1))),
    winner_id: Schema.optionalKey(Schema.Array(OpponentIDSchema).check(Schema.isMinLength(1))),
    winner_type: Schema.optionalKey(Schema.Array(OpponentTypeSchema).check(Schema.isMinLength(1))),
    year: Schema.optionalKey(Schema.Array(SerieYearSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'description',
        'end_at',
        'id',
        'league_id',
        'modified_at',
        'name',
        'season',
        'slug',
        'tier',
        'winner_id',
        'winner_type',
        'year',
      ].includes(key),
    ),
  ),
)

export type FilterOverSeriesSchema = Schema.Schema.Type<typeof FilterOverSeriesSchema>

export const FilterOverShortTournamentsSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(
      Schema.Array(TournamentBeginAtSchema).check(Schema.isMinLength(1)),
    ),
    end_at: Schema.optionalKey(Schema.Array(TournamentEndAtSchema).check(Schema.isMinLength(1))),
    id: Schema.optionalKey(Schema.Array(TournamentIDSchema).check(Schema.isMinLength(1))),
    live_supported: Schema.optionalKey(TournamentLiveSupportedSchema),
    modified_at: Schema.optionalKey(
      Schema.Array(TournamentModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(TournamentNameSchema).check(Schema.isMinLength(1))),
    prizepool: Schema.optionalKey(
      Schema.Array(TournamentPrizepoolSchema).check(Schema.isMinLength(1)),
    ),
    serie_id: Schema.optionalKey(Schema.Array(SerieIDSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(TournamentSlugSchema).check(Schema.isMinLength(1))),
    winner_id: Schema.optionalKey(Schema.Array(OpponentIDSchema).check(Schema.isMinLength(1))),
    winner_type: Schema.optionalKey(Schema.Array(OpponentTypeSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'end_at',
        'id',
        'live_supported',
        'modified_at',
        'name',
        'prizepool',
        'serie_id',
        'slug',
        'winner_id',
        'winner_type',
      ].includes(key),
    ),
  ),
)

export type FilterOverShortTournamentsSchema = Schema.Schema.Type<
  typeof FilterOverShortTournamentsSchema
>

export const FilterOverShortVideogameVersionsSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.optionalKey(VideogameVersionIsCurrentSchema),
    name: Schema.optionalKey(Schema.Array(VideogameVersionSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['current', 'name'].includes(key)),
  ),
)

export type FilterOverShortVideogameVersionsSchema = Schema.Schema.Type<
  typeof FilterOverShortVideogameVersionsSchema
>

export const FilterOverTeamsSchema = Schema.StructWithRest(
  Schema.Struct({
    acronym: Schema.optionalKey(Schema.Array(TeamAcronymSchema).check(Schema.isMinLength(1))),
    id: Schema.optionalKey(Schema.Array(TeamIDSchema).check(Schema.isMinLength(1))),
    location: Schema.optionalKey(Schema.Array(TeamLocationSchema).check(Schema.isMinLength(1))),
    modified_at: Schema.optionalKey(
      Schema.Array(TeamModifiedAtSchema).check(Schema.isMinLength(1)),
    ),
    name: Schema.optionalKey(Schema.Array(TeamNameSchema).check(Schema.isMinLength(1))),
    slug: Schema.optionalKey(Schema.Array(TeamSlugSchema).check(Schema.isMinLength(1))),
    videogame_id: Schema.optionalKey(Schema.Array(VideogameIDSchema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acronym', 'id', 'location', 'modified_at', 'name', 'slug', 'videogame_id'].includes(key),
    ),
  ),
)

export type FilterOverTeamsSchema = Schema.Schema.Type<typeof FilterOverTeamsSchema>

export const RangeOverBracketsSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(
      Schema.Array(MatchBeginAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    detailed_stats: Schema.optionalKey(
      Schema.Array(MatchDetailedStatsSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    draw: Schema.optionalKey(Schema.Array(MatchIsDrawSchema).check(Schema.isBetweenLength(2, 2))),
    end_at: Schema.optionalKey(Schema.Array(MatchEndAtSchema).check(Schema.isBetweenLength(2, 2))),
    forfeit: Schema.optionalKey(
      Schema.Array(MatchIsForfeitSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    game_advantage: Schema.optionalKey(
      Schema.Array(OpponentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    id: Schema.optionalKey(Schema.Array(MatchIDSchema).check(Schema.isBetweenLength(2, 2))),
    live_embed_url: Schema.optionalKey(
      Schema.Array(MatchEmbedLiveVideoURLDeprecatedSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    match_type: Schema.optionalKey(
      Schema.Array(MatchTypeSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    modified_at: Schema.optionalKey(
      Schema.Array(MatchModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(MatchNameSchema).check(Schema.isBetweenLength(2, 2))),
    number_of_games: Schema.optionalKey(
      Schema.Array(GameCountSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    official_stream_url: Schema.optionalKey(
      Schema.Array(MatchOfficialStreamURLSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    original_scheduled_at: Schema.optionalKey(
      Schema.Array(MatchOriginalScheduledAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    scheduled_at: Schema.optionalKey(
      Schema.Array(MatchScheduledAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    slug: Schema.optionalKey(Schema.Array(MatchSlugSchema).check(Schema.isBetweenLength(2, 2))),
    status: Schema.optionalKey(Schema.Array(MatchStatusSchema).check(Schema.isBetweenLength(2, 2))),
    tournament_id: Schema.optionalKey(
      Schema.Array(TournamentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    winner_id: Schema.optionalKey(
      Schema.Array(OpponentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'detailed_stats',
        'draw',
        'end_at',
        'forfeit',
        'game_advantage',
        'id',
        'live_embed_url',
        'match_type',
        'modified_at',
        'name',
        'number_of_games',
        'official_stream_url',
        'original_scheduled_at',
        'scheduled_at',
        'slug',
        'status',
        'tournament_id',
        'winner_id',
      ].includes(key),
    ),
  ),
)

export type RangeOverBracketsSchema = Schema.Schema.Type<typeof RangeOverBracketsSchema>

export const RangeOverLeaguesSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Array(LeagueIDSchema).check(Schema.isBetweenLength(2, 2))),
    modified_at: Schema.optionalKey(
      Schema.Array(LeagueModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(LeagueNameSchema).check(Schema.isBetweenLength(2, 2))),
    slug: Schema.optionalKey(Schema.Array(LeagueSlugSchema).check(Schema.isBetweenLength(2, 2))),
    url: Schema.optionalKey(Schema.Array(LeagueURLSchema).check(Schema.isBetweenLength(2, 2))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'modified_at', 'name', 'slug', 'url'].includes(key)),
  ),
)

export type RangeOverLeaguesSchema = Schema.Schema.Type<typeof RangeOverLeaguesSchema>

export const RangeOverMatchesSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(
      Schema.Array(MatchBeginAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    detailed_stats: Schema.optionalKey(
      Schema.Array(MatchDetailedStatsSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    draw: Schema.optionalKey(Schema.Array(MatchIsDrawSchema).check(Schema.isBetweenLength(2, 2))),
    end_at: Schema.optionalKey(Schema.Array(MatchEndAtSchema).check(Schema.isBetweenLength(2, 2))),
    forfeit: Schema.optionalKey(
      Schema.Array(MatchIsForfeitSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    id: Schema.optionalKey(Schema.Array(MatchIDSchema).check(Schema.isBetweenLength(2, 2))),
    match_type: Schema.optionalKey(
      Schema.Array(MatchTypeSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    modified_at: Schema.optionalKey(
      Schema.Array(MatchModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(MatchNameSchema).check(Schema.isBetweenLength(2, 2))),
    number_of_games: Schema.optionalKey(
      Schema.Array(GameCountSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    scheduled_at: Schema.optionalKey(
      Schema.Array(MatchScheduledAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    slug: Schema.optionalKey(Schema.Array(MatchSlugSchema).check(Schema.isBetweenLength(2, 2))),
    status: Schema.optionalKey(Schema.Array(MatchStatusSchema).check(Schema.isBetweenLength(2, 2))),
    tournament_id: Schema.optionalKey(
      Schema.Array(TournamentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    winner_id: Schema.optionalKey(
      Schema.Array(OpponentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'detailed_stats',
        'draw',
        'end_at',
        'forfeit',
        'id',
        'match_type',
        'modified_at',
        'name',
        'number_of_games',
        'scheduled_at',
        'slug',
        'status',
        'tournament_id',
        'winner_id',
      ].includes(key),
    ),
  ),
)

export type RangeOverMatchesSchema = Schema.Schema.Type<typeof RangeOverMatchesSchema>

export const RangeOverPlayersSchema = Schema.StructWithRest(
  Schema.Struct({
    birth_year: Schema.optionalKey(
      Schema.Array(PlayerBirthYearSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    birthday: Schema.optionalKey(
      Schema.Array(PlayerBirthdaySchema).check(Schema.isBetweenLength(2, 2)),
    ),
    first_name: Schema.optionalKey(
      Schema.Array(PlayerFirstNameSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    hometown: Schema.optionalKey(
      Schema.Array(PlayerHometownSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    id: Schema.optionalKey(Schema.Array(PlayerIDSchema).check(Schema.isBetweenLength(2, 2))),
    last_name: Schema.optionalKey(
      Schema.Array(PlayerLastNameSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(PlayerNameSchema).check(Schema.isBetweenLength(2, 2))),
    nationality: Schema.optionalKey(
      Schema.Array(PlayerNationalitySchema).check(Schema.isBetweenLength(2, 2)),
    ),
    role: Schema.optionalKey(
      Schema.Array(PlayerRoleSlugSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    slug: Schema.optionalKey(Schema.Array(PlayerSlugSchema).check(Schema.isBetweenLength(2, 2))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'birth_year',
        'birthday',
        'first_name',
        'hometown',
        'id',
        'last_name',
        'name',
        'nationality',
        'role',
        'slug',
      ].includes(key),
    ),
  ),
)

export type RangeOverPlayersSchema = Schema.Schema.Type<typeof RangeOverPlayersSchema>

export const RangeOverSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(
      Schema.Array(SerieBeginAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    description: Schema.optionalKey(
      Schema.Array(SerieDescriptionSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    end_at: Schema.optionalKey(Schema.Array(SerieEndAtSchema).check(Schema.isBetweenLength(2, 2))),
    id: Schema.optionalKey(Schema.Array(SerieIDSchema).check(Schema.isBetweenLength(2, 2))),
    league_id: Schema.optionalKey(Schema.Array(LeagueIDSchema).check(Schema.isBetweenLength(2, 2))),
    modified_at: Schema.optionalKey(
      Schema.Array(SerieModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(SerieNameSchema).check(Schema.isBetweenLength(2, 2))),
    season: Schema.optionalKey(Schema.Array(SerieSeasonSchema).check(Schema.isBetweenLength(2, 2))),
    slug: Schema.optionalKey(Schema.Array(SerieSlugSchema).check(Schema.isBetweenLength(2, 2))),
    tier: Schema.optionalKey(Schema.Array(SerieTierSchema).check(Schema.isBetweenLength(2, 2))),
    winner_id: Schema.optionalKey(
      Schema.Array(OpponentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    winner_type: Schema.optionalKey(
      Schema.Array(OpponentTypeSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    year: Schema.optionalKey(Schema.Array(SerieYearSchema).check(Schema.isBetweenLength(2, 2))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'description',
        'end_at',
        'id',
        'league_id',
        'modified_at',
        'name',
        'season',
        'slug',
        'tier',
        'winner_id',
        'winner_type',
        'year',
      ].includes(key),
    ),
  ),
)

export type RangeOverSeriesSchema = Schema.Schema.Type<typeof RangeOverSeriesSchema>

export const RangeOverShortTournamentsSchema = Schema.StructWithRest(
  Schema.Struct({
    begin_at: Schema.optionalKey(
      Schema.Array(TournamentBeginAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    end_at: Schema.optionalKey(
      Schema.Array(TournamentEndAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    id: Schema.optionalKey(Schema.Array(TournamentIDSchema).check(Schema.isBetweenLength(2, 2))),
    modified_at: Schema.optionalKey(
      Schema.Array(TournamentModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(
      Schema.Array(TournamentNameSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    prizepool: Schema.optionalKey(
      Schema.Array(TournamentPrizepoolSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    serie_id: Schema.optionalKey(Schema.Array(SerieIDSchema).check(Schema.isBetweenLength(2, 2))),
    slug: Schema.optionalKey(
      Schema.Array(TournamentSlugSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    winner_id: Schema.optionalKey(
      Schema.Array(OpponentIDSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    winner_type: Schema.optionalKey(
      Schema.Array(OpponentTypeSchema).check(Schema.isBetweenLength(2, 2)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'begin_at',
        'end_at',
        'id',
        'modified_at',
        'name',
        'prizepool',
        'serie_id',
        'slug',
        'winner_id',
        'winner_type',
      ].includes(key),
    ),
  ),
)

export type RangeOverShortTournamentsSchema = Schema.Schema.Type<
  typeof RangeOverShortTournamentsSchema
>

export const RangeOverShortVideogameVersionsSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.optionalKey(
      Schema.Array(VideogameVersionIsCurrentSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(
      Schema.Array(VideogameVersionSchema).check(Schema.isBetweenLength(2, 2)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['current', 'name'].includes(key)),
  ),
)

export type RangeOverShortVideogameVersionsSchema = Schema.Schema.Type<
  typeof RangeOverShortVideogameVersionsSchema
>

export const RangeOverTeamsSchema = Schema.StructWithRest(
  Schema.Struct({
    acronym: Schema.optionalKey(
      Schema.Array(TeamAcronymSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    id: Schema.optionalKey(Schema.Array(TeamIDSchema).check(Schema.isBetweenLength(2, 2))),
    location: Schema.optionalKey(
      Schema.Array(TeamLocationSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    modified_at: Schema.optionalKey(
      Schema.Array(TeamModifiedAtSchema).check(Schema.isBetweenLength(2, 2)),
    ),
    name: Schema.optionalKey(Schema.Array(TeamNameSchema).check(Schema.isBetweenLength(2, 2))),
    slug: Schema.optionalKey(Schema.Array(TeamSlugSchema).check(Schema.isBetweenLength(2, 2))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acronym', 'id', 'location', 'modified_at', 'name', 'slug'].includes(key),
    ),
  ),
)

export type RangeOverTeamsSchema = Schema.Schema.Type<typeof RangeOverTeamsSchema>

export const SearchOverBracketsSchema = Schema.StructWithRest(
  Schema.Struct({
    live_embed_url: Schema.optionalKey(MatchEmbedLiveVideoURLDeprecatedSchema),
    match_type: Schema.optionalKey(MatchTypeSchema),
    name: Schema.optionalKey(MatchNameSchema),
    official_stream_url: Schema.optionalKey(MatchOfficialStreamURLSchema),
    slug: Schema.optionalKey(MatchSlugSchema),
    status: Schema.optionalKey(MatchStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['live_embed_url', 'match_type', 'name', 'official_stream_url', 'slug', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type SearchOverBracketsSchema = Schema.Schema.Type<typeof SearchOverBracketsSchema>

export const SearchOverLeaguesSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(LeagueNameSchema),
    slug: Schema.optionalKey(LeagueSlugSchema),
    url: Schema.optionalKey(LeagueURLSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'slug', 'url'].includes(key)),
  ),
)

export type SearchOverLeaguesSchema = Schema.Schema.Type<typeof SearchOverLeaguesSchema>

export const SearchOverMatchesSchema = Schema.StructWithRest(
  Schema.Struct({
    match_type: Schema.optionalKey(MatchTypeSchema),
    name: Schema.optionalKey(MatchNameSchema),
    slug: Schema.optionalKey(MatchSlugSchema),
    status: Schema.optionalKey(MatchStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['match_type', 'name', 'slug', 'status'].includes(key)),
  ),
)

export type SearchOverMatchesSchema = Schema.Schema.Type<typeof SearchOverMatchesSchema>

export const SearchOverPlayersSchema = Schema.StructWithRest(
  Schema.Struct({
    birthday: Schema.optionalKey(PlayerBirthdaySchema),
    first_name: Schema.optionalKey(PlayerFirstNameSchema),
    hometown: Schema.optionalKey(PlayerHometownSchema),
    last_name: Schema.optionalKey(PlayerLastNameSchema),
    name: Schema.optionalKey(PlayerNameSchema),
    nationality: Schema.optionalKey(PlayerNationalitySchema),
    role: Schema.optionalKey(PlayerRoleSlugSchema),
    slug: Schema.optionalKey(PlayerSlugSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'birthday',
        'first_name',
        'hometown',
        'last_name',
        'name',
        'nationality',
        'role',
        'slug',
      ].includes(key),
    ),
  ),
)

export type SearchOverPlayersSchema = Schema.Schema.Type<typeof SearchOverPlayersSchema>

export const SearchOverSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(SerieDescriptionSchema),
    name: Schema.optionalKey(SerieNameSchema),
    season: Schema.optionalKey(SerieSeasonSchema),
    slug: Schema.optionalKey(SerieSlugSchema),
    tier: Schema.optionalKey(SerieTierSchema),
    winner_type: Schema.optionalKey(OpponentTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'name', 'season', 'slug', 'tier', 'winner_type'].includes(key),
    ),
  ),
)

export type SearchOverSeriesSchema = Schema.Schema.Type<typeof SearchOverSeriesSchema>

export const SearchOverShortTournamentsSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(TournamentNameSchema),
    prizepool: Schema.optionalKey(TournamentPrizepoolSchema),
    slug: Schema.optionalKey(TournamentSlugSchema),
    winner_type: Schema.optionalKey(OpponentTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'prizepool', 'slug', 'winner_type'].includes(key)),
  ),
)

export type SearchOverShortTournamentsSchema = Schema.Schema.Type<
  typeof SearchOverShortTournamentsSchema
>

export const SearchOverShortVideogameVersionsSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(VideogameVersionSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
)

export type SearchOverShortVideogameVersionsSchema = Schema.Schema.Type<
  typeof SearchOverShortVideogameVersionsSchema
>

export const SearchOverTeamsSchema = Schema.StructWithRest(
  Schema.Struct({
    acronym: Schema.optionalKey(TeamAcronymSchema),
    location: Schema.optionalKey(TeamLocationSchema),
    name: Schema.optionalKey(TeamNameSchema),
    slug: Schema.optionalKey(TeamSlugSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acronym', 'location', 'name', 'slug'].includes(key)),
  ),
)

export type SearchOverTeamsSchema = Schema.Schema.Type<typeof SearchOverTeamsSchema>

export const SortOverBracketsSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverBracketsSchema = Schema.Schema.Type<typeof SortOverBracketsSchema>

export const SortOverLeaguesSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverLeaguesSchema = Schema.Schema.Type<typeof SortOverLeaguesSchema>

export const SortOverMatchesSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverMatchesSchema = Schema.Schema.Type<typeof SortOverMatchesSchema>

export const SortOverPlayersSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverPlayersSchema = Schema.Schema.Type<typeof SortOverPlayersSchema>

export const SortOverSeriesSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverSeriesSchema = Schema.Schema.Type<typeof SortOverSeriesSchema>

export const SortOverShortTournamentsSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverShortTournamentsSchema = Schema.Schema.Type<
  typeof SortOverShortTournamentsSchema
>

export const SortOverShortVideogameVersionsSchema = Schema.Array(
  Schema.Literals(['current', '-current', 'name', '-name']),
).check(Schema.isMinLength(1))

export type SortOverShortVideogameVersionsSchema = Schema.Schema.Type<
  typeof SortOverShortVideogameVersionsSchema
>

export const SortOverTeamsSchema = Schema.Array(
  Schema.Literals([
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
).check(Schema.isMinLength(1))

export type SortOverTeamsSchema = Schema.Schema.Type<typeof SortOverTeamsSchema>

export const TypeOverAdditionIncidentsSchema = Schema.Array(
  Schema.Literals(['league', 'match', 'player', 'serie', 'team', 'tournament']),
).check(Schema.isMinLength(1))

export type TypeOverAdditionIncidentsSchema = Schema.Schema.Type<
  typeof TypeOverAdditionIncidentsSchema
>

export const TypeOverChangeIncidentsSchema = Schema.Array(
  Schema.Literals(['league', 'match', 'player', 'serie', 'team', 'tournament']),
).check(Schema.isMinLength(1))

export type TypeOverChangeIncidentsSchema = Schema.Schema.Type<typeof TypeOverChangeIncidentsSchema>

export const TypeOverDeletionIncidentsSchema = Schema.Array(
  Schema.Literals(['league', 'match', 'player', 'serie', 'team', 'tournament']),
).check(Schema.isMinLength(1))

export type TypeOverDeletionIncidentsSchema = Schema.Schema.Type<
  typeof TypeOverDeletionIncidentsSchema
>

export const TypeOverIncidentsSchema = Schema.Array(
  Schema.Literals(['league', 'match', 'player', 'serie', 'team', 'tournament']),
).check(Schema.isMinLength(1))

export type TypeOverIncidentsSchema = Schema.Schema.Type<typeof TypeOverIncidentsSchema>

export const VideogameOverAdditionIncidentsSchema = Schema.Array(VideogameIDOrSlugSchema).check(
  Schema.isMinLength(1),
)

export type VideogameOverAdditionIncidentsSchema = Schema.Schema.Type<
  typeof VideogameOverAdditionIncidentsSchema
>

export const VideogameOverChangeIncidentsSchema = Schema.Array(VideogameIDOrSlugSchema).check(
  Schema.isMinLength(1),
)

export type VideogameOverChangeIncidentsSchema = Schema.Schema.Type<
  typeof VideogameOverChangeIncidentsSchema
>

export const VideogameOverDeletionIncidentsSchema = Schema.Array(VideogameIDOrSlugSchema).check(
  Schema.isMinLength(1),
)

export type VideogameOverDeletionIncidentsSchema = Schema.Schema.Type<
  typeof VideogameOverDeletionIncidentsSchema
>

export const VideogameOverIncidentsSchema = Schema.Array(VideogameIDOrSlugSchema).check(
  Schema.isMinLength(1),
)

export type VideogameOverIncidentsSchema = Schema.Schema.Type<typeof VideogameOverIncidentsSchema>
