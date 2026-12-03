import * as z from 'zod'

export const IncidentChangeTypeSchema = z.enum(['creation', 'deletion', 'update'])

export type IncidentChangeTypeSchema = z.infer<typeof IncidentChangeTypeSchema>

export const LeagueIDSchema = z.int().min(1)

export type LeagueIDSchema = z.infer<typeof LeagueIDSchema>

export const MatchIDSchema = z.int().min(1)

export type MatchIDSchema = z.infer<typeof MatchIDSchema>

export const PlayerIDSchema = z.int().min(1)

export type PlayerIDSchema = z.infer<typeof PlayerIDSchema>

export const SerieIDSchema = z.int().min(1)

export type SerieIDSchema = z.infer<typeof SerieIDSchema>

export const TeamIDSchema = z.int().min(1)

export type TeamIDSchema = z.infer<typeof TeamIDSchema>

export const TournamentIDSchema = z.int().min(1)

export type TournamentIDSchema = z.infer<typeof TournamentIDSchema>

export const IncidentIDSchema = z
  .union([
    LeagueIDSchema,
    MatchIDSchema,
    PlayerIDSchema,
    SerieIDSchema,
    TeamIDSchema,
    TournamentIDSchema,
  ])
  .meta({ description: 'An incident ID' })

export type IncidentIDSchema = z.infer<typeof IncidentIDSchema>

export const IncidentModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type IncidentModifiedAtSchema = z.infer<typeof IncidentModifiedAtSchema>

export const LeagueImageURLSchema = z.url()

export type LeagueImageURLSchema = z.infer<typeof LeagueImageURLSchema>

export const LeagueModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type LeagueModifiedAtSchema = z.infer<typeof LeagueModifiedAtSchema>

export const LeagueNameSchema = z.string()

export type LeagueNameSchema = z.infer<typeof LeagueNameSchema>

export const SerieBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type SerieBeginAtSchema = z.infer<typeof SerieBeginAtSchema>

export const SerieDescriptionSchema = z.string()

export type SerieDescriptionSchema = z.infer<typeof SerieDescriptionSchema>

export const SerieEndAtSchema = z.iso.datetime({ offset: true }).min(1)

export type SerieEndAtSchema = z.infer<typeof SerieEndAtSchema>

export const SerieFullNameSchema = z.string()

export type SerieFullNameSchema = z.infer<typeof SerieFullNameSchema>

export const SerieModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type SerieModifiedAtSchema = z.infer<typeof SerieModifiedAtSchema>

export const SerieNameSchema = z.string()

export type SerieNameSchema = z.infer<typeof SerieNameSchema>

export const SerieSeasonSchema = z.string()

export type SerieSeasonSchema = z.infer<typeof SerieSeasonSchema>

export const SerieSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type SerieSlugSchema = z.infer<typeof SerieSlugSchema>

export const SerieTierSchema = z.string()

export type SerieTierSchema = z.infer<typeof SerieTierSchema>

export const OpponentIDSchema = z.union([PlayerIDSchema, TeamIDSchema])

export type OpponentIDSchema = z.infer<typeof OpponentIDSchema>

export const OpponentTypeSchema = z.enum(['Player', 'Team'])

export type OpponentTypeSchema = z.infer<typeof OpponentTypeSchema>

export const SerieYearSchema = z.int().min(2012)

export type SerieYearSchema = z.infer<typeof SerieYearSchema>

export const BaseSerieSchema = z
  .strictObject({
    begin_at: SerieBeginAtSchema.nullable().meta({ deprecated: false }),
    description: SerieDescriptionSchema.nullable().meta({ deprecated: false }),
    end_at: SerieEndAtSchema.nullable().meta({ deprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: SerieNameSchema.nullable().meta({ deprecated: false }),
    season: SerieSeasonSchema.nullable().meta({ deprecated: false }),
    slug: SerieSlugSchema,
    tier: SerieTierSchema.nullable().meta({ deprecated: false }),
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
    year: SerieYearSchema,
  })
  .meta({ deprecated: false })

export type BaseSerieSchema = z.infer<typeof BaseSerieSchema>

export const BaseSeriesSchema = z.array(BaseSerieSchema)

export type BaseSeriesSchema = z.infer<typeof BaseSeriesSchema>

export const LeagueSlugSchema = z
  .string()
  .regex(/^[a-z0-9:_-]+$/)
  .min(1)

export type LeagueSlugSchema = z.infer<typeof LeagueSlugSchema>

export const LeagueURLSchema = z.url()

export type LeagueURLSchema = z.infer<typeof LeagueURLSchema>

export const VideogameVersionSchema = z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)

export type VideogameVersionSchema = z.infer<typeof VideogameVersionSchema>

export const LeagueVideogameLoLSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(1),
    name: z.literal('LoL'),
    slug: z.literal('league-of-legends'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameLoLSchema = z.infer<typeof LeagueVideogameLoLSchema>

export const LeagueVideogameCSGOSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(3),
    name: z.literal('CS:GO'),
    slug: z.literal('cs-go'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameCSGOSchema = z.infer<typeof LeagueVideogameCSGOSchema>

export const LeagueVideogameDota2Schema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(4),
    name: z.literal('Dota 2'),
    slug: z.literal('dota-2'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameDota2Schema = z.infer<typeof LeagueVideogameDota2Schema>

export const LeagueVideogameOverwatchSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(14),
    name: z.literal('Overwatch'),
    slug: z.literal('ow'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameOverwatchSchema = z.infer<typeof LeagueVideogameOverwatchSchema>

export const LeagueVideogamePUBGSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(20),
    name: z.literal('PUBG'),
    slug: z.literal('pubg'),
  })
  .meta({ deprecated: false })

export type LeagueVideogamePUBGSchema = z.infer<typeof LeagueVideogamePUBGSchema>

export const LeagueVideogameRocketLeagueSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(22),
    name: z.literal('Rocket League'),
    slug: z.literal('rl'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameRocketLeagueSchema = z.infer<typeof LeagueVideogameRocketLeagueSchema>

export const LeagueVideogameCodmwSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(23),
    name: z.literal('Call of Duty'),
    slug: z.literal('cod-mw'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameCodmwSchema = z.infer<typeof LeagueVideogameCodmwSchema>

export const LeagueVideogameR6siegeSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(24),
    name: z.literal('Rainbow 6 Siege'),
    slug: z.literal('r6-siege'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameR6siegeSchema = z.infer<typeof LeagueVideogameR6siegeSchema>

export const LeagueVideogameFifaSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(25),
    name: z.literal('FIFA'),
    slug: z.literal('fifa'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameFifaSchema = z.infer<typeof LeagueVideogameFifaSchema>

export const LeagueVideogameValorantSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(26),
    name: z.literal('Valorant'),
    slug: z.literal('valorant'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameValorantSchema = z.infer<typeof LeagueVideogameValorantSchema>

export const LeagueVideogameSchema = z.xor([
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

export type LeagueVideogameSchema = z.infer<typeof LeagueVideogameSchema>

export const LeagueSchema = z
  .strictObject({
    id: LeagueIDSchema,
    image_url: LeagueImageURLSchema.nullable().meta({ deprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: LeagueURLSchema.nullable().meta({ deprecated: false }),
    videogame: LeagueVideogameSchema,
  })
  .meta({ deprecated: false })

export type LeagueSchema = z.infer<typeof LeagueSchema>

export const IncidentOfTypeLeagueSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: LeagueSchema,
    type: z.literal('league'),
  })
  .meta({ description: 'An added or changed league', deprecated: false })

export type IncidentOfTypeLeagueSchema = z.infer<typeof IncidentOfTypeLeagueSchema>

export const MatchBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchBeginAtSchema = z.infer<typeof MatchBeginAtSchema>

export const MatchDetailedStatsSchema = z
  .boolean()
  .meta({ description: 'Whether the match offers full stats' })

export type MatchDetailedStatsSchema = z.infer<typeof MatchDetailedStatsSchema>

export const MatchIsDrawSchema = z
  .boolean()
  .meta({ description: 'Whether result of the match is a draw' })

export type MatchIsDrawSchema = z.infer<typeof MatchIsDrawSchema>

export const MatchEndAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchEndAtSchema = z.infer<typeof MatchEndAtSchema>

export const MatchIsForfeitSchema = z.boolean().meta({ description: 'Whether match was forfeited' })

export type MatchIsForfeitSchema = z.infer<typeof MatchIsForfeitSchema>

export const GameBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type GameBeginAtSchema = z.infer<typeof GameBeginAtSchema>

export const GameCompleteSchema = z
  .boolean()
  .meta({ description: "Whether game data are complete and won't change" })

export type GameCompleteSchema = z.infer<typeof GameCompleteSchema>

export const GameDetailedStatsSchema = z
  .boolean()
  .meta({ description: 'Whether the game offers full stats' })

export type GameDetailedStatsSchema = z.infer<typeof GameDetailedStatsSchema>

export const GameEndAtSchema = z.iso.datetime({ offset: true }).min(1)

export type GameEndAtSchema = z.infer<typeof GameEndAtSchema>

export const GameIsFinishedSchema = z.boolean().meta({ description: 'Whether game is finished' })

export type GameIsFinishedSchema = z.infer<typeof GameIsFinishedSchema>

export const GameIsForfeitSchema = z.boolean().meta({ description: 'Whether game is forfeit' })

export type GameIsForfeitSchema = z.infer<typeof GameIsForfeitSchema>

export const LoLGameIDSchema = z.int().min(1)

export type LoLGameIDSchema = z.infer<typeof LoLGameIDSchema>

export const CSGOGameIDSchema = z.int().min(1)

export type CSGOGameIDSchema = z.infer<typeof CSGOGameIDSchema>

export const OwGameIDSchema = z.int().min(1)

export type OwGameIDSchema = z.infer<typeof OwGameIDSchema>

export const Dota2GameIDSchema = z.int().min(1)

export type Dota2GameIDSchema = z.infer<typeof Dota2GameIDSchema>

export const PUBGGameIDSchema = z.int().min(1)

export type PUBGGameIDSchema = z.infer<typeof PUBGGameIDSchema>

export const GameIDSchema = z
  .union([LoLGameIDSchema, CSGOGameIDSchema, OwGameIDSchema, Dota2GameIDSchema, PUBGGameIDSchema])
  .meta({ description: 'A game ID' })

export type GameIDSchema = z.infer<typeof GameIDSchema>

export const GameLengthSchema = z.int().min(0)

export type GameLengthSchema = z.infer<typeof GameLengthSchema>

export const GamePositionSchema = z.int().min(1)

export type GamePositionSchema = z.infer<typeof GamePositionSchema>

export const GameStatusSchema = z.enum(['finished', 'not_played', 'not_started', 'running'])

export type GameStatusSchema = z.infer<typeof GameStatusSchema>

export const GameVideoUrlSchema = z.url()

export type GameVideoUrlSchema = z.infer<typeof GameVideoUrlSchema>

export const GameWinnerSchema = z
  .strictObject({
    id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type GameWinnerSchema = z.infer<typeof GameWinnerSchema>

export const GameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: GameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type GameSchema = z.infer<typeof GameSchema>

export const GamesSchema = z.array(GameSchema)

export type GamesSchema = z.infer<typeof GamesSchema>

export const BaseLeagueSchema = z
  .strictObject({
    id: LeagueIDSchema,
    image_url: LeagueImageURLSchema.nullable().meta({ deprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    slug: LeagueSlugSchema,
    url: LeagueURLSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BaseLeagueSchema = z.infer<typeof BaseLeagueSchema>

export const MatchLiveOpensAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchLiveOpensAtSchema = z.infer<typeof MatchLiveOpensAtSchema>

export const MatchLiveIsSupportedSchema = z
  .boolean()
  .meta({ description: 'Whether live is supported' })

export type MatchLiveIsSupportedSchema = z.infer<typeof MatchLiveIsSupportedSchema>

export const MatchLiveURLSchema = z.url()

export type MatchLiveURLSchema = z.infer<typeof MatchLiveURLSchema>

export const MatchLiveSchema = z
  .strictObject({
    opens_at: MatchLiveOpensAtSchema.nullable().meta({ deprecated: false }),
    supported: MatchLiveIsSupportedSchema,
    url: MatchLiveURLSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type MatchLiveSchema = z.infer<typeof MatchLiveSchema>

export const MatchEmbedLiveVideoURLDeprecatedSchema = z
  .url()
  .meta({ description: 'Use `.streams.official.embed_url` instead' })

export type MatchEmbedLiveVideoURLDeprecatedSchema = z.infer<
  typeof MatchEmbedLiveVideoURLDeprecatedSchema
>

export const MatchTypeSchema = z.enum(['best_of', 'custom', 'first_to', 'ow_best_of'])

export type MatchTypeSchema = z.infer<typeof MatchTypeSchema>

export const MatchModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchModifiedAtSchema = z.infer<typeof MatchModifiedAtSchema>

export const MatchNameSchema = z.string()

export type MatchNameSchema = z.infer<typeof MatchNameSchema>

export const GameCountSchema = z.int().min(0).meta({ description: 'Number of games' })

export type GameCountSchema = z.infer<typeof GameCountSchema>

export const MatchOfficialStreamURLSchema = z
  .url()
  .meta({ description: 'Use `.streams.official.raw_url` instead' })

export type MatchOfficialStreamURLSchema = z.infer<typeof MatchOfficialStreamURLSchema>

export const PlayerBirthYearSchema = z
  .number()
  .min(0)
  .meta({ description: 'Not present if the client did not subscribe to the appropriate plan.' })

export type PlayerBirthYearSchema = z.infer<typeof PlayerBirthYearSchema>

export const PlayerBirthdaySchema = z
  .string()
  .meta({ description: 'Not present if the client did not subscribe to the appropriate plan.' })

export type PlayerBirthdaySchema = z.infer<typeof PlayerBirthdaySchema>

export const PlayerFirstNameSchema = z.string()

export type PlayerFirstNameSchema = z.infer<typeof PlayerFirstNameSchema>

export const PlayerHometownSchema = z.string()

export type PlayerHometownSchema = z.infer<typeof PlayerHometownSchema>

export const PlayerImageURLSchema = z.url()

export type PlayerImageURLSchema = z.infer<typeof PlayerImageURLSchema>

export const PlayerLastNameSchema = z.string()

export type PlayerLastNameSchema = z.infer<typeof PlayerLastNameSchema>

export const PlayerNameSchema = z.string()

export type PlayerNameSchema = z.infer<typeof PlayerNameSchema>

export const PlayerNationalitySchema = z.string()

export type PlayerNationalitySchema = z.infer<typeof PlayerNationalitySchema>

export const PlayerRoleSlugSchema = z.string()

export type PlayerRoleSlugSchema = z.infer<typeof PlayerRoleSlugSchema>

export const PlayerSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type PlayerSlugSchema = z.infer<typeof PlayerSlugSchema>

export const BasePlayerSchema = z
  .strictObject({
    birth_year: PlayerBirthYearSchema.nullable().meta({ deprecated: false }),
    birthday: PlayerBirthdaySchema.nullable().meta({ deprecated: false }),
    first_name: PlayerFirstNameSchema.nullable().meta({ deprecated: false }),
    hometown: PlayerHometownSchema.nullable().meta({ deprecated: false }),
    id: PlayerIDSchema,
    image_url: PlayerImageURLSchema.nullable().meta({ deprecated: false }),
    last_name: PlayerLastNameSchema.nullable().meta({ deprecated: false }),
    name: PlayerNameSchema,
    nationality: PlayerNationalitySchema.nullable().meta({ deprecated: false }),
    role: PlayerRoleSlugSchema.nullable().meta({ deprecated: false }),
    slug: PlayerSlugSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BasePlayerSchema = z.infer<typeof BasePlayerSchema>

export const TeamAcronymSchema = z.string()

export type TeamAcronymSchema = z.infer<typeof TeamAcronymSchema>

export const TeamImageURLSchema = z.url()

export type TeamImageURLSchema = z.infer<typeof TeamImageURLSchema>

export const TeamLocationSchema = z
  .string()
  .meta({ description: "The team's organization location" })

export type TeamLocationSchema = z.infer<typeof TeamLocationSchema>

export const TeamModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type TeamModifiedAtSchema = z.infer<typeof TeamModifiedAtSchema>

export const TeamNameSchema = z.string()

export type TeamNameSchema = z.infer<typeof TeamNameSchema>

export const TeamSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type TeamSlugSchema = z.infer<typeof TeamSlugSchema>

export const BaseTeamSchema = z
  .strictObject({
    acronym: TeamAcronymSchema.nullable().meta({ deprecated: false }),
    id: TeamIDSchema,
    image_url: TeamImageURLSchema.nullable().meta({ deprecated: false }),
    location: TeamLocationSchema.nullable().meta({ deprecated: false }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    slug: TeamSlugSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BaseTeamSchema = z.infer<typeof BaseTeamSchema>

export const BaseOpponentSchema = z.xor([BasePlayerSchema, BaseTeamSchema])

export type BaseOpponentSchema = z.infer<typeof BaseOpponentSchema>

export const OpponentSchema = z
  .strictObject({ opponent: BaseOpponentSchema, type: OpponentTypeSchema })
  .meta({ deprecated: false })

export type OpponentSchema = z.infer<typeof OpponentSchema>

export const OpponentsSchema = z.array(OpponentSchema)

export type OpponentsSchema = z.infer<typeof OpponentsSchema>

export const MatchOriginalScheduledAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchOriginalScheduledAtSchema = z.infer<typeof MatchOriginalScheduledAtSchema>

export const MatchIsRescheduledSchema = z
  .boolean()
  .meta({ description: 'Whether match has been rescheduled' })

export type MatchIsRescheduledSchema = z.infer<typeof MatchIsRescheduledSchema>

export const MatchScoreSchema = z.int().min(0)

export type MatchScoreSchema = z.infer<typeof MatchScoreSchema>

export const MatchTeamResultSchema = z
  .strictObject({ score: MatchScoreSchema, team_id: TeamIDSchema })
  .meta({ deprecated: false })

export type MatchTeamResultSchema = z.infer<typeof MatchTeamResultSchema>

export const MatchPlayerResultSchema = z
  .strictObject({ player_id: PlayerIDSchema, score: MatchScoreSchema })
  .meta({ deprecated: false })

export type MatchPlayerResultSchema = z.infer<typeof MatchPlayerResultSchema>

export const MatchResultSchema = z.union([MatchTeamResultSchema, MatchPlayerResultSchema])

export type MatchResultSchema = z.infer<typeof MatchResultSchema>

export const MatchResultsSchema = z.array(MatchResultSchema)

export type MatchResultsSchema = z.infer<typeof MatchResultsSchema>

export const MatchScheduledAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MatchScheduledAtSchema = z.infer<typeof MatchScheduledAtSchema>

export const MatchSlugSchema = z
  .string()
  .regex(/^[ a-zA-Z0-9_-]+$/)
  .min(1)

export type MatchSlugSchema = z.infer<typeof MatchSlugSchema>

export const MatchStatusSchema = z.enum([
  'canceled',
  'finished',
  'not_started',
  'postponed',
  'running',
])

export type MatchStatusSchema = z.infer<typeof MatchStatusSchema>

export const MatchEmbedLiveVideoURLSchema = z.url()

export type MatchEmbedLiveVideoURLSchema = z.infer<typeof MatchEmbedLiveVideoURLSchema>

export const MatchLiveVideoRawURLSchema = z.url()

export type MatchLiveVideoRawURLSchema = z.infer<typeof MatchLiveVideoRawURLSchema>

export const MatchLocalizedStreamSchema = z
  .strictObject({
    embed_url: MatchEmbedLiveVideoURLSchema.nullable().meta({ deprecated: false }),
    raw_url: MatchLiveVideoRawURLSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type MatchLocalizedStreamSchema = z.infer<typeof MatchLocalizedStreamSchema>

export const MatchLocalizedStreamsSchema = z
  .strictObject({
    english: MatchLocalizedStreamSchema,
    official: MatchLocalizedStreamSchema,
    russian: MatchLocalizedStreamSchema,
  })
  .meta({ deprecated: true })

export type MatchLocalizedStreamsSchema = z.infer<typeof MatchLocalizedStreamsSchema>

export const StreamEmbedURLSchema = z.url().meta({ description: 'URL to embed in an iframe.' })

export type StreamEmbedURLSchema = z.infer<typeof StreamEmbedURLSchema>

export const StreamLanguageSchema = z
  .enum([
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
  ])
  .meta({ description: 'Language alpha-2 code according to ISO 649-1 standard.' })

export type StreamLanguageSchema = z.infer<typeof StreamLanguageSchema>

export const StreamIsMainSchema = z
  .boolean()
  .meta({ description: 'Whether it is the main stream. Main stream is always official.' })

export type StreamIsMainSchema = z.infer<typeof StreamIsMainSchema>

export const StreamIsOfficialSchema = z
  .boolean()
  .meta({ description: 'Whether it is an official broadcast.' })

export type StreamIsOfficialSchema = z.infer<typeof StreamIsOfficialSchema>

export const StreamURLSchema = z.url().meta({ description: 'URL to the stream on host website.' })

export type StreamURLSchema = z.infer<typeof StreamURLSchema>

export const StreamSchema = z
  .strictObject({
    embed_url: StreamEmbedURLSchema.nullable().meta({ deprecated: false }),
    language: StreamLanguageSchema,
    main: StreamIsMainSchema,
    official: StreamIsOfficialSchema,
    raw_url: StreamURLSchema,
  })
  .meta({ deprecated: false })

export type StreamSchema = z.infer<typeof StreamSchema>

export const StreamsListSchema = z.array(StreamSchema)

export type StreamsListSchema = z.infer<typeof StreamsListSchema>

export const TournamentBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type TournamentBeginAtSchema = z.infer<typeof TournamentBeginAtSchema>

export const TournamentEndAtSchema = z.iso.datetime({ offset: true }).min(1)

export type TournamentEndAtSchema = z.infer<typeof TournamentEndAtSchema>

export const TournamentLiveSupportedSchema = z
  .boolean()
  .meta({ description: 'Whether live is supported' })

export type TournamentLiveSupportedSchema = z.infer<typeof TournamentLiveSupportedSchema>

export const TournamentModifiedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type TournamentModifiedAtSchema = z.infer<typeof TournamentModifiedAtSchema>

export const TournamentNameSchema = z.string()

export type TournamentNameSchema = z.infer<typeof TournamentNameSchema>

export const TournamentPrizepoolSchema = z.string()

export type TournamentPrizepoolSchema = z.infer<typeof TournamentPrizepoolSchema>

export const TournamentSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type TournamentSlugSchema = z.infer<typeof TournamentSlugSchema>

export const BaseTournamentSchema = z
  .strictObject({
    begin_at: TournamentBeginAtSchema.nullable().meta({ deprecated: false }),
    end_at: TournamentEndAtSchema.nullable().meta({ deprecated: false }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: TournamentPrizepoolSchema.nullable().meta({ deprecated: false }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BaseTournamentSchema = z.infer<typeof BaseTournamentSchema>

export const CurrentVideogameSchema = z.union([
  z.strictObject({
    id: z.literal(1),
    name: z.literal('LoL'),
    slug: z.literal('league-of-legends'),
  }),
  z.strictObject({ id: z.literal(3), name: z.literal('CS:GO'), slug: z.literal('cs-go') }),
  z.strictObject({ id: z.literal(4), name: z.literal('Dota 2'), slug: z.literal('dota-2') }),
  z.strictObject({ id: z.literal(14), name: z.literal('Overwatch'), slug: z.literal('ow') }),
  z.strictObject({ id: z.literal(20), name: z.literal('PUBG'), slug: z.literal('pubg') }),
  z.strictObject({ id: z.literal(22), name: z.literal('Rocket League'), slug: z.literal('rl') }),
  z.strictObject({ id: z.literal(23), name: z.literal('Call of Duty'), slug: z.literal('cod-mw') }),
  z.strictObject({
    id: z.literal(24),
    name: z.literal('Rainbow 6 Siege'),
    slug: z.literal('r6-siege'),
  }),
  z.strictObject({ id: z.literal(25), name: z.literal('FIFA'), slug: z.literal('fifa') }),
  z.strictObject({ id: z.literal(26), name: z.literal('Valorant'), slug: z.literal('valorant') }),
])

export type CurrentVideogameSchema = z.infer<typeof CurrentVideogameSchema>

export const VideogameVersionIsCurrentSchema = z
  .boolean()
  .meta({ description: 'Whether this videogame version is current' })

export type VideogameVersionIsCurrentSchema = z.infer<typeof VideogameVersionIsCurrentSchema>

export const ShortVideogameVersionSchema = z
  .strictObject({ current: VideogameVersionIsCurrentSchema, name: VideogameVersionSchema })
  .meta({ deprecated: false })

export type ShortVideogameVersionSchema = z.infer<typeof ShortVideogameVersionSchema>

export const MatchSchema = z
  .strictObject({
    begin_at: MatchBeginAtSchema.nullable().meta({ deprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: MatchEndAtSchema.nullable().meta({ deprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: OpponentIDSchema.nullable().meta({ deprecated: false }),
    games: GamesSchema,
    id: MatchIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema.nullable().meta({ deprecated: true }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: MatchOfficialStreamURLSchema.nullable().meta({ deprecated: true }),
    opponents: OpponentsSchema,
    original_scheduled_at: MatchOriginalScheduledAtSchema.nullable().meta({ deprecated: false }),
    rescheduled: MatchIsRescheduledSchema.nullable().meta({ deprecated: false }),
    results: MatchResultsSchema,
    scheduled_at: MatchScheduledAtSchema.nullable().meta({ deprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: MatchSlugSchema.nullable().meta({ deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: ShortVideogameVersionSchema.nullable().meta({ deprecated: false }),
    winner: BaseOpponentSchema.nullable().meta({ deprecated: false }),
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type MatchSchema = z.infer<typeof MatchSchema>

export const IncidentOfTypeMatchSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: MatchSchema,
    type: z.literal('match'),
  })
  .meta({ description: 'An added or changed match', deprecated: false })

export type IncidentOfTypeMatchSchema = z.infer<typeof IncidentOfTypeMatchSchema>

export const PlayerSchema = z
  .strictObject({
    birth_year: PlayerBirthYearSchema.nullable().meta({ deprecated: false }).exactOptional(),
    birthday: PlayerBirthdaySchema.nullable().meta({ deprecated: false }).exactOptional(),
    current_team: BaseTeamSchema.nullable().meta({ deprecated: false }),
    current_videogame: CurrentVideogameSchema.nullable().meta({ deprecated: false }),
    first_name: PlayerFirstNameSchema.nullable().meta({ deprecated: false }),
    hometown: PlayerHometownSchema.nullable().meta({ deprecated: false }),
    id: PlayerIDSchema,
    image_url: PlayerImageURLSchema.nullable().meta({ deprecated: false }),
    last_name: PlayerLastNameSchema.nullable().meta({ deprecated: false }),
    name: PlayerNameSchema,
    nationality: PlayerNationalitySchema.nullable().meta({ deprecated: false }),
    role: PlayerRoleSlugSchema.nullable().meta({ deprecated: false }),
    slug: PlayerSlugSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type PlayerSchema = z.infer<typeof PlayerSchema>

export const IncidentOfTypePlayerSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: PlayerSchema,
    type: z.literal('player'),
  })
  .meta({ description: 'An added or changed player', deprecated: false })

export type IncidentOfTypePlayerSchema = z.infer<typeof IncidentOfTypePlayerSchema>

export const BaseTournamentsSchema = z.array(BaseTournamentSchema)

export type BaseTournamentsSchema = z.infer<typeof BaseTournamentsSchema>

export const VideogameTitleIDSchema = z.int().min(1)

export type VideogameTitleIDSchema = z.infer<typeof VideogameTitleIDSchema>

export const VideogameTitleNameSchema = z.string()

export type VideogameTitleNameSchema = z.infer<typeof VideogameTitleNameSchema>

export const VideogameIDSchema = z
  .union([
    z.literal(1),
    z.literal(3),
    z.literal(4),
    z.literal(14),
    z.literal(20),
    z.literal(22),
    z.literal(23),
    z.literal(24),
    z.literal(25),
    z.literal(26),
  ])
  .meta({ description: 'A videogame ID' })

export type VideogameIDSchema = z.infer<typeof VideogameIDSchema>

export const VideogameTitleSchema = z
  .strictObject({
    id: VideogameTitleIDSchema,
    name: VideogameTitleNameSchema,
    videogame_id: VideogameIDSchema,
  })
  .meta({ deprecated: false })

export type VideogameTitleSchema = z.infer<typeof VideogameTitleSchema>

export const SerieSchema = z
  .strictObject({
    begin_at: SerieBeginAtSchema.nullable().meta({ deprecated: false }),
    description: SerieDescriptionSchema.nullable().meta({ deprecated: false }),
    end_at: SerieEndAtSchema.nullable().meta({ deprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: SerieNameSchema.nullable().meta({ deprecated: false }),
    season: SerieSeasonSchema.nullable().meta({ deprecated: false }),
    slug: SerieSlugSchema,
    tier: SerieTierSchema.nullable().meta({ deprecated: false }),
    tournaments: BaseTournamentsSchema,
    videogame: CurrentVideogameSchema,
    videogame_title: VideogameTitleSchema.nullable().meta({ deprecated: false }),
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
    year: SerieYearSchema,
  })
  .meta({ description: 'A serie, an occurrence of a league event', deprecated: false })

export type SerieSchema = z.infer<typeof SerieSchema>

export const IncidentOfTypeSerieSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: SerieSchema,
    type: z.literal('serie'),
  })
  .meta({ description: 'An added or changed serie', deprecated: false })

export type IncidentOfTypeSerieSchema = z.infer<typeof IncidentOfTypeSerieSchema>

export const BasePlayersSchema = z.array(BasePlayerSchema)

export type BasePlayersSchema = z.infer<typeof BasePlayersSchema>

export const TeamSchema = z
  .strictObject({
    acronym: TeamAcronymSchema.nullable().meta({ deprecated: false }),
    current_videogame: CurrentVideogameSchema.nullable().meta({ deprecated: false }),
    id: TeamIDSchema,
    image_url: TeamImageURLSchema.nullable().meta({ deprecated: false }),
    location: TeamLocationSchema.nullable().meta({ deprecated: false }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    players: BasePlayersSchema,
    slug: TeamSlugSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type TeamSchema = z.infer<typeof TeamSchema>

export const IncidentOfTypeTeamSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TeamSchema,
    type: z.literal('team'),
  })
  .meta({ description: 'An added or changed team', deprecated: false })

export type IncidentOfTypeTeamSchema = z.infer<typeof IncidentOfTypeTeamSchema>

export const TournamentRosterItemSchema = z
  .strictObject({ players: BasePlayersSchema, team: BaseTeamSchema })
  .meta({ deprecated: false })

export type TournamentRosterItemSchema = z.infer<typeof TournamentRosterItemSchema>

export const TournamentRosterItemsSchema = z.array(TournamentRosterItemSchema)

export type TournamentRosterItemsSchema = z.infer<typeof TournamentRosterItemsSchema>

export const BaseMatchSchema = z
  .strictObject({
    begin_at: MatchBeginAtSchema.nullable().meta({ deprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: MatchEndAtSchema.nullable().meta({ deprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: OpponentIDSchema.nullable().meta({ deprecated: false }),
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema.nullable().meta({ deprecated: true }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: MatchOfficialStreamURLSchema.nullable().meta({ deprecated: true }),
    original_scheduled_at: MatchOriginalScheduledAtSchema.nullable().meta({ deprecated: false }),
    rescheduled: MatchIsRescheduledSchema.nullable().meta({ deprecated: false }),
    scheduled_at: MatchScheduledAtSchema.nullable().meta({ deprecated: false }),
    slug: MatchSlugSchema.nullable().meta({ deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BaseMatchSchema = z.infer<typeof BaseMatchSchema>

export const BaseMatchesSchema = z.array(BaseMatchSchema)

export type BaseMatchesSchema = z.infer<typeof BaseMatchesSchema>

export const BaseTeamsSchema = z.array(BaseTeamSchema)

export type BaseTeamsSchema = z.infer<typeof BaseTeamsSchema>

export const TournamentSchema = z
  .strictObject({
    begin_at: TournamentBeginAtSchema.nullable().meta({ deprecated: false }),
    end_at: TournamentEndAtSchema.nullable().meta({ deprecated: false }),
    expected_roster: TournamentRosterItemsSchema,
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: TournamentPrizepoolSchema.nullable().meta({ deprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type TournamentSchema = z.infer<typeof TournamentSchema>

export const IncidentOfTypeTournamentSchema = z
  .strictObject({
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TournamentSchema,
    type: z.literal('tournament'),
  })
  .meta({ description: 'An added or changed tournament', deprecated: false })

export type IncidentOfTypeTournamentSchema = z.infer<typeof IncidentOfTypeTournamentSchema>

export const NonDeletionIncidentSchema = z.xor([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
])

export type NonDeletionIncidentSchema = z.infer<typeof NonDeletionIncidentSchema>

export const AdditionIncidentsSchema = z.array(NonDeletionIncidentSchema)

export type AdditionIncidentsSchema = z.infer<typeof AdditionIncidentsSchema>

export const BettingBaseTournamentSchema = z
  .strictObject({
    begin_at: TournamentBeginAtSchema.nullable().meta({ deprecated: false }),
    end_at: TournamentEndAtSchema.nullable().meta({ deprecated: false }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: TournamentPrizepoolSchema.nullable().meta({ deprecated: false }),
    slug: TournamentSlugSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingBaseTournamentSchema = z.infer<typeof BettingBaseTournamentSchema>

export const CSGOOutcomeSchema = z.enum([
  'defused',
  'eliminated',
  'exploded',
  'planted_eliminated',
  'timeout',
])

export type CSGOOutcomeSchema = z.infer<typeof CSGOOutcomeSchema>

export const CSGORoundIDSchema = z.int().min(1)

export type CSGORoundIDSchema = z.infer<typeof CSGORoundIDSchema>

export const CSGOIsTerroristSchema = z
  .boolean()
  .meta({ description: 'For Counter Strike: Global Offensive: whether team is on T side' })

export type CSGOIsTerroristSchema = z.infer<typeof CSGOIsTerroristSchema>

export const CSGOIsRoundWinnerSchema = z
  .boolean()
  .meta({ description: 'For Counter Strike: Global Offensive: whether team has won the round' })

export type CSGOIsRoundWinnerSchema = z.infer<typeof CSGOIsRoundWinnerSchema>

export const BettingCSGOGameRoundTeamSchema = z
  .strictObject({
    outcome: CSGOOutcomeSchema,
    round: CSGORoundIDSchema,
    team_id: TeamIDSchema,
    terrorist: CSGOIsTerroristSchema,
    winner: CSGOIsRoundWinnerSchema,
  })
  .meta({ description: "Team's data for a Round", deprecated: false })

export type BettingCSGOGameRoundTeamSchema = z.infer<typeof BettingCSGOGameRoundTeamSchema>

export const BettingCSGOGameRoundTeamsSchema = z.array(BettingCSGOGameRoundTeamSchema)

export type BettingCSGOGameRoundTeamsSchema = z.infer<typeof BettingCSGOGameRoundTeamsSchema>

export const BettingGameRoundTeamsSchema = z.xor([BettingCSGOGameRoundTeamsSchema])

export type BettingGameRoundTeamsSchema = z.infer<typeof BettingGameRoundTeamsSchema>

export const CSGOMapIDSchema = z.int().min(1)

export type CSGOMapIDSchema = z.infer<typeof CSGOMapIDSchema>

export const CSGOMapImageURLSchema = z.url()

export type CSGOMapImageURLSchema = z.infer<typeof CSGOMapImageURLSchema>

export const CSGOMapNameSchema = z.string()

export type CSGOMapNameSchema = z.infer<typeof CSGOMapNameSchema>

export const CSGOMapSchema = z
  .strictObject({
    id: CSGOMapIDSchema,
    image_url: CSGOMapImageURLSchema.nullable().meta({ deprecated: false }),
    name: CSGOMapNameSchema,
  })
  .meta({ deprecated: false })

export type CSGOMapSchema = z.infer<typeof CSGOMapSchema>

export const CSGONumberOfRoundsSchema = z
  .int()
  .min(0)
  .meta({ description: 'For Counter Strike: Global Offensive: number of rounds for a game' })

export type CSGONumberOfRoundsSchema = z.infer<typeof CSGONumberOfRoundsSchema>

export const BettingCSGOGameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_round_teams: BettingGameRoundTeamsSchema.nullable().meta({ deprecated: false }),
    id: CSGOGameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    map: CSGOMapSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    number_of_rounds: CSGONumberOfRoundsSchema.nullable().meta({ deprecated: false }),
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingCSGOGameSchema = z.infer<typeof BettingCSGOGameSchema>

export const BettingDota2GameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: Dota2GameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingDota2GameSchema = z.infer<typeof BettingDota2GameSchema>

export const LoLBaronKillsSchema = z.int().min(0)

export type LoLBaronKillsSchema = z.infer<typeof LoLBaronKillsSchema>

export const LoLTeamColorSchema = z.enum(['blue', 'red'])

export type LoLTeamColorSchema = z.infer<typeof LoLTeamColorSchema>

export const LoLDragonKillsSchema = z.int().min(0)

export type LoLDragonKillsSchema = z.infer<typeof LoLDragonKillsSchema>

export const LoLTeamGotFirstBaronSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first baron Nashor' })

export type LoLTeamGotFirstBaronSchema = z.infer<typeof LoLTeamGotFirstBaronSchema>

export const LoLTeamGotFirstBloodSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first blood' })

export type LoLTeamGotFirstBloodSchema = z.infer<typeof LoLTeamGotFirstBloodSchema>

export const LoLTeamGotFirstDragonSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first dragon' })

export type LoLTeamGotFirstDragonSchema = z.infer<typeof LoLTeamGotFirstDragonSchema>

export const LoLTeamGotFirstHeraldSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first herald' })

export type LoLTeamGotFirstHeraldSchema = z.infer<typeof LoLTeamGotFirstHeraldSchema>

export const LoLTeamGotFirstInhibitorSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first inhibitor' })

export type LoLTeamGotFirstInhibitorSchema = z.infer<typeof LoLTeamGotFirstInhibitorSchema>

export const LoLTeamGotFirstTowerSchema = z
  .boolean()
  .meta({ description: 'For League-of-Legends: whether team got first tower' })

export type LoLTeamGotFirstTowerSchema = z.infer<typeof LoLTeamGotFirstTowerSchema>

export const LoLGoldSchema = z.int().min(0)

export type LoLGoldSchema = z.infer<typeof LoLGoldSchema>

export const LoLHeraldKillsSchema = z.int().min(0)

export type LoLHeraldKillsSchema = z.infer<typeof LoLHeraldKillsSchema>

export const LoLInhibitorKillsSchema = z.int().min(0)

export type LoLInhibitorKillsSchema = z.infer<typeof LoLInhibitorKillsSchema>

export const LoLTeamKillsSchema = z.int().min(0)

export type LoLTeamKillsSchema = z.infer<typeof LoLTeamKillsSchema>

export const LoLTowerKillsSchema = z.int().min(0)

export type LoLTowerKillsSchema = z.infer<typeof LoLTowerKillsSchema>

export const BettingLoLGameTeamSchema = z
  .strictObject({
    baron_kills: LoLBaronKillsSchema.nullable().meta({ deprecated: false }),
    color: LoLTeamColorSchema,
    dragon_kills: LoLDragonKillsSchema.nullable().meta({ deprecated: false }),
    first_baron: LoLTeamGotFirstBaronSchema.nullable().meta({ deprecated: false }),
    first_blood: LoLTeamGotFirstBloodSchema.nullable().meta({ deprecated: false }),
    first_dragon: LoLTeamGotFirstDragonSchema.nullable().meta({ deprecated: false }),
    first_herald: LoLTeamGotFirstHeraldSchema.nullable().meta({ deprecated: false }),
    first_inhibitor: LoLTeamGotFirstInhibitorSchema.nullable().meta({ deprecated: false }),
    first_tower: LoLTeamGotFirstTowerSchema.nullable().meta({ deprecated: false }),
    gold_earned: LoLGoldSchema.nullable().meta({ deprecated: false }),
    herald_kill: LoLHeraldKillsSchema.nullable().meta({ deprecated: false }),
    inhibitor_kills: LoLInhibitorKillsSchema.nullable().meta({ deprecated: false }),
    team_id: TeamIDSchema,
    team_kills: LoLTeamKillsSchema.nullable().meta({ deprecated: false }),
    tower_kills: LoLTowerKillsSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ description: "Team's data for a Game", deprecated: false })

export type BettingLoLGameTeamSchema = z.infer<typeof BettingLoLGameTeamSchema>

export const BettingLoLGameTeamsSchema = z.array(BettingLoLGameTeamSchema)

export type BettingLoLGameTeamsSchema = z.infer<typeof BettingLoLGameTeamsSchema>

export const BettingGameTeamsSchema = z.xor([BettingLoLGameTeamsSchema])

export type BettingGameTeamsSchema = z.infer<typeof BettingGameTeamsSchema>

export const BettingLoLGameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_teams: BettingGameTeamsSchema.nullable().meta({ deprecated: false }),
    id: LoLGameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingLoLGameSchema = z.infer<typeof BettingLoLGameSchema>

export const BettingOwGameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: OwGameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingOwGameSchema = z.infer<typeof BettingOwGameSchema>

export const BettingPUBGGameSchema = z
  .strictObject({
    begin_at: GameBeginAtSchema.nullable().meta({ deprecated: false }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: GameEndAtSchema.nullable().meta({ deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: PUBGGameIDSchema,
    length: GameLengthSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: GameVideoUrlSchema.nullable().meta({ deprecated: false }),
    winner: GameWinnerSchema,
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingPUBGGameSchema = z.infer<typeof BettingPUBGGameSchema>

export const BettingGameSchema = z.union([
  BettingCSGOGameSchema,
  BettingDota2GameSchema,
  BettingLoLGameSchema,
  BettingOwGameSchema,
  BettingPUBGGameSchema,
])

export type BettingGameSchema = z.infer<typeof BettingGameSchema>

export const BettingGamesSchema = z.array(BettingGameSchema)

export type BettingGamesSchema = z.infer<typeof BettingGamesSchema>

export const BlueprintIDSchema = z.int().min(1)

export type BlueprintIDSchema = z.infer<typeof BlueprintIDSchema>

export const BlueprintNameSchema = z.string()

export type BlueprintNameSchema = z.infer<typeof BlueprintNameSchema>

export const BettingGroupSchema = z
  .strictObject({ id: BlueprintIDSchema, name: BlueprintNameSchema })
  .meta({ deprecated: true })

export type BettingGroupSchema = z.infer<typeof BettingGroupSchema>

export const LeagueVideogameFortniteSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(21),
    name: z.literal('Fortnite'),
    slug: z.literal('fortnite'),
  })
  .meta({ deprecated: false })

export type LeagueVideogameFortniteSchema = z.infer<typeof LeagueVideogameFortniteSchema>

export const BettingLeagueVideogameSchema = z.xor([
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

export type BettingLeagueVideogameSchema = z.infer<typeof BettingLeagueVideogameSchema>

export const BettingLeagueSchema = z
  .strictObject({
    id: LeagueIDSchema,
    image_url: LeagueImageURLSchema.nullable().meta({ deprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: LeagueURLSchema.nullable().meta({ deprecated: false }),
    videogame: BettingLeagueVideogameSchema,
  })
  .meta({ deprecated: false })

export type BettingLeagueSchema = z.infer<typeof BettingLeagueSchema>

export const BettingLeaguesSchema = z.array(BettingLeagueSchema)

export type BettingLeaguesSchema = z.infer<typeof BettingLeaguesSchema>

export const BlueprintSchema = z
  .strictObject({ id: BlueprintIDSchema, name: BlueprintNameSchema })
  .meta({ deprecated: false })

export type BlueprintSchema = z.infer<typeof BlueprintSchema>

export const MatchBookableSchema = z.boolean().meta({ description: 'Whether match can be booked' })

export type MatchBookableSchema = z.infer<typeof MatchBookableSchema>

export const MatchBookedSchema = z.boolean().meta({ description: 'Whether match has been booked' })

export type MatchBookedSchema = z.infer<typeof MatchBookedSchema>

export const MatchLiveAvailableSchema = z
  .boolean()
  .meta({ description: 'Whether live is available' })

export type MatchLiveAvailableSchema = z.infer<typeof MatchLiveAvailableSchema>

export const MarketsCreatedSchema = z
  .boolean()
  .meta({ description: 'Whether markets has been created' })

export type MarketsCreatedSchema = z.infer<typeof MarketsCreatedSchema>

export const MarketsUpdatedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type MarketsUpdatedAtSchema = z.infer<typeof MarketsUpdatedAtSchema>

export const MatchPandaScoreReviewedSchema = z
  .boolean()
  .meta({ description: 'Whether PandaScore reviewed the match' })

export type MatchPandaScoreReviewedSchema = z.infer<typeof MatchPandaScoreReviewedSchema>

export const MatchSettledSchema = z
  .boolean()
  .meta({ description: 'Whether match has been settled' })

export type MatchSettledSchema = z.infer<typeof MatchSettledSchema>

export const BettingMetadataSchema = z
  .strictObject({
    betting_group: BettingGroupSchema.nullable().meta({ deprecated: false }),
    blueprint: BlueprintSchema.nullable().meta({ deprecated: false }),
    bookable: MatchBookableSchema,
    booked: MatchBookedSchema,
    live_available: MatchLiveAvailableSchema,
    markets_created: MarketsCreatedSchema,
    markets_updated_at: MarketsUpdatedAtSchema,
    pandascore_reviewed: MatchPandaScoreReviewedSchema,
    settled: MatchSettledSchema,
  })
  .meta({ deprecated: false })

export type BettingMetadataSchema = z.infer<typeof BettingMetadataSchema>

export const BettingSerieSchema = z
  .strictObject({
    begin_at: SerieBeginAtSchema.nullable().meta({ deprecated: false }),
    description: SerieDescriptionSchema.nullable().meta({ deprecated: false }),
    end_at: SerieEndAtSchema.nullable().meta({ deprecated: false }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    league_image_url: LeagueImageURLSchema.nullable().meta({ deprecated: false }),
    league_name: LeagueNameSchema,
    modified_at: SerieModifiedAtSchema,
    name: SerieNameSchema.nullable().meta({ deprecated: false }),
    season: SerieSeasonSchema.nullable().meta({ deprecated: false }),
    slug: SerieSlugSchema,
    tier: SerieTierSchema.nullable().meta({ deprecated: false }),
    videogame: CurrentVideogameSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
    year: SerieYearSchema,
  })
  .meta({ deprecated: false })

export type BettingSerieSchema = z.infer<typeof BettingSerieSchema>

export const BettingMatchStatusSchema = z.enum([
  'canceled',
  'finished',
  'live',
  'not_booked',
  'pending',
  'postponed',
  'pre_match',
  'settled',
])

export type BettingMatchStatusSchema = z.infer<typeof BettingMatchStatusSchema>

export const BettingMatchSchema = z
  .strictObject({
    begin_at: MatchBeginAtSchema.nullable().meta({ deprecated: false }),
    betting_metadata: BettingMetadataSchema,
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: MatchEndAtSchema.nullable().meta({ deprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: OpponentIDSchema.nullable().meta({ deprecated: false }),
    games: BettingGamesSchema,
    id: MatchIDSchema,
    league: BettingLeagueSchema.nullable().meta({ deprecated: false }),
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema.nullable().meta({ deprecated: true }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: MatchOfficialStreamURLSchema.nullable().meta({ deprecated: true }),
    opponents: OpponentsSchema,
    original_scheduled_at: MatchOriginalScheduledAtSchema.nullable().meta({ deprecated: false }),
    rescheduled: MatchIsRescheduledSchema.nullable().meta({ deprecated: false }),
    results: MatchResultsSchema,
    scheduled_at: MatchScheduledAtSchema.nullable().meta({ deprecated: false }),
    serie: BettingSerieSchema.nullable().meta({ deprecated: false }),
    serie_id: SerieIDSchema,
    slug: MatchSlugSchema.nullable().meta({ deprecated: false }),
    status: BettingMatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BettingBaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: ShortVideogameVersionSchema.nullable().meta({ deprecated: false }),
    winner: BaseOpponentSchema.nullable().meta({ deprecated: false }),
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingMatchSchema = z.infer<typeof BettingMatchSchema>

export const BettingMatchesSchema = z.array(BettingMatchSchema)

export type BettingMatchesSchema = z.infer<typeof BettingMatchesSchema>

export const MarketIDSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type MarketIDSchema = z.infer<typeof MarketIDSchema>

export const MarketLineSchema = z.string()

export type MarketLineSchema = z.infer<typeof MarketLineSchema>

export const MarketMarginSchema = z.number().min(0)

export type MarketMarginSchema = z.infer<typeof MarketMarginSchema>

export const MarketNameSchema = z.string()

export type MarketNameSchema = z.infer<typeof MarketNameSchema>

export const SelectionLineSchema = z.string()

export type SelectionLineSchema = z.infer<typeof SelectionLineSchema>

export const SelectionNameSchema = z.string()

export type SelectionNameSchema = z.infer<typeof SelectionNameSchema>

export const SelectionPositionSchema = z.int().min(0)

export type SelectionPositionSchema = z.infer<typeof SelectionPositionSchema>

export const SelectionProbabilitySchema = z.number().min(0).max(1)

export type SelectionProbabilitySchema = z.infer<typeof SelectionProbabilitySchema>

export const SelectionProbabilityWithMarginSchema = z.number().min(0).max(1)

export type SelectionProbabilityWithMarginSchema = z.infer<
  typeof SelectionProbabilityWithMarginSchema
>

export const SelectionResultSchema = z.enum(['lose', 'void', 'win'])

export type SelectionResultSchema = z.infer<typeof SelectionResultSchema>

export const SelectionTemplateSchema = z.string()

export type SelectionTemplateSchema = z.infer<typeof SelectionTemplateSchema>

export const MarketSelectionSchema = z
  .strictObject({
    line: SelectionLineSchema.nullable().meta({ deprecated: false }),
    name: SelectionNameSchema,
    participant_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    participant_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
    position: SelectionPositionSchema,
    probability: SelectionProbabilitySchema,
    probability_with_margin: SelectionProbabilityWithMarginSchema,
    result: SelectionResultSchema.nullable().meta({ deprecated: false }),
    template: SelectionTemplateSchema,
  })
  .meta({ deprecated: false })

export type MarketSelectionSchema = z.infer<typeof MarketSelectionSchema>

export const MarketSelectionsSchema = z.array(MarketSelectionSchema)

export type MarketSelectionsSchema = z.infer<typeof MarketSelectionsSchema>

export const MarketStatusSchema = z.enum(['deactivated', 'new', 'settled', 'suspended'])

export type MarketStatusSchema = z.infer<typeof MarketStatusSchema>

export const MarketTemplateSchema = z.string()

export type MarketTemplateSchema = z.infer<typeof MarketTemplateSchema>

export const MarketSchema = z
  .strictObject({
    id: MarketIDSchema,
    line: MarketLineSchema.nullable().meta({ deprecated: false }),
    margin: MarketMarginSchema,
    name: MarketNameSchema,
    participant_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    participant_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
    selections: MarketSelectionsSchema,
    status: MarketStatusSchema,
    template: MarketTemplateSchema,
  })
  .meta({ deprecated: false })

export type MarketSchema = z.infer<typeof MarketSchema>

export const MarketsSchema = z.array(MarketSchema)

export type MarketsSchema = z.infer<typeof MarketsSchema>

export const MatchMarketGameSchema = z
  .strictObject({ id: GameIDSchema, markets: MarketsSchema })
  .meta({ deprecated: false })

export type MatchMarketGameSchema = z.infer<typeof MatchMarketGameSchema>

export const MatchMarketGamesSchema = z.array(MatchMarketGameSchema)

export type MatchMarketGamesSchema = z.infer<typeof MatchMarketGamesSchema>

export const MatchMarketsSchema = z
  .strictObject({ games: MatchMarketGamesSchema, id: MatchIDSchema, markets: MarketsSchema })
  .meta({ deprecated: false })

export type MatchMarketsSchema = z.infer<typeof MatchMarketsSchema>

export const BettingMatchesMarketsSchema = z.array(MatchMarketsSchema)

export type BettingMatchesMarketsSchema = z.infer<typeof BettingMatchesMarketsSchema>

export const BettingSeriesSchema = z.array(BettingSerieSchema)

export type BettingSeriesSchema = z.infer<typeof BettingSeriesSchema>

export const BettingTournamentSchema = z
  .strictObject({
    begin_at: TournamentBeginAtSchema.nullable().meta({ deprecated: false }),
    end_at: TournamentEndAtSchema.nullable().meta({ deprecated: false }),
    id: TournamentIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: TournamentPrizepoolSchema.nullable().meta({ deprecated: false }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    videogame: CurrentVideogameSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BettingTournamentSchema = z.infer<typeof BettingTournamentSchema>

export const BettingTournamentsSchema = z.array(BettingTournamentSchema)

export type BettingTournamentsSchema = z.infer<typeof BettingTournamentsSchema>

export const PreviousMatchTypeSchema = z.enum(['loser', 'winner'])

export type PreviousMatchTypeSchema = z.infer<typeof PreviousMatchTypeSchema>

export const PreviousMatchSchema = z
  .strictObject({ match_id: MatchIDSchema, type: PreviousMatchTypeSchema })
  .meta({ deprecated: false })

export type PreviousMatchSchema = z.infer<typeof PreviousMatchSchema>

export const PreviousMatchesSchema = z.array(PreviousMatchSchema)

export type PreviousMatchesSchema = z.infer<typeof PreviousMatchesSchema>

export const BracketSchema = z
  .strictObject({
    begin_at: MatchBeginAtSchema.nullable().meta({ deprecated: false }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: MatchEndAtSchema.nullable().meta({ deprecated: false }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: OpponentIDSchema.nullable().meta({ deprecated: false }),
    games: GamesSchema,
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema.nullable().meta({ deprecated: true }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: MatchOfficialStreamURLSchema.nullable().meta({ deprecated: true }),
    opponents: OpponentsSchema,
    original_scheduled_at: MatchOriginalScheduledAtSchema.nullable().meta({ deprecated: false }),
    previous_matches: PreviousMatchesSchema,
    scheduled_at: MatchScheduledAtSchema.nullable().meta({ deprecated: false }),
    slug: MatchSlugSchema.nullable().meta({ deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type BracketSchema = z.infer<typeof BracketSchema>

export const StandingRankSchema = z.int().min(0)

export type StandingRankSchema = z.infer<typeof StandingRankSchema>

export const BracketStandingSchema = z
  .strictObject({ last_match: BaseMatchSchema, rank: StandingRankSchema, team: BaseTeamSchema })
  .meta({ deprecated: false })

export type BracketStandingSchema = z.infer<typeof BracketStandingSchema>

export const BracketsSchema = z.array(BracketSchema)

export type BracketsSchema = z.infer<typeof BracketsSchema>

export const CSGOWeaponIDSchema = z.int().min(1)

export type CSGOWeaponIDSchema = z.infer<typeof CSGOWeaponIDSchema>

export const CSGOWeaponSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type CSGOWeaponSlugSchema = z.infer<typeof CSGOWeaponSlugSchema>

export const CSGOWeaponIDOrSlugSchema = z
  .xor([CSGOWeaponIDSchema, CSGOWeaponSlugSchema])
  .meta({ description: 'For Counter Strike: Global Offensive: a weapon ID or slug' })

export type CSGOWeaponIDOrSlugSchema = z.infer<typeof CSGOWeaponIDOrSlugSchema>

export const DeletionIncidentChangeTypeSchema = z.literal('deletion')

export type DeletionIncidentChangeTypeSchema = z.infer<typeof DeletionIncidentChangeTypeSchema>

export const IncidentDeletedAtSchema = z.iso.datetime({ offset: true }).min(1)

export type IncidentDeletedAtSchema = z.infer<typeof IncidentDeletedAtSchema>

export const IncidentDeletionReasonReplacedSchema = z
  .string()
  .regex(/^Replaced by (serie|tournament) [0-9]+$/)
  .meta({ description: 'The entity has been replaced with another one of another type.' })

export type IncidentDeletionReasonReplacedSchema = z.infer<
  typeof IncidentDeletionReasonReplacedSchema
>

export const IncidentDeletionReasonMergedSchema = z
  .string()
  .regex(/^Merged with [0-9]+$/)
  .meta({ description: 'The entity has been merged with another one of the same type.' })

export type IncidentDeletionReasonMergedSchema = z.infer<typeof IncidentDeletionReasonMergedSchema>

export const IncidentDeletionReasonDeletedSchema = z
  .literal('Model deleted')
  .meta({ description: 'The entity no longer exists.' })

export type IncidentDeletionReasonDeletedSchema = z.infer<
  typeof IncidentDeletionReasonDeletedSchema
>

export const IncidentDeletionReasonSchema = z.xor([
  IncidentDeletionReasonReplacedSchema,
  IncidentDeletionReasonMergedSchema,
  IncidentDeletionReasonDeletedSchema,
])

export type IncidentDeletionReasonSchema = z.infer<typeof IncidentDeletionReasonSchema>

export const DeletionObjectSchema = z
  .strictObject({
    deleted_at: IncidentDeletedAtSchema,
    reason: IncidentDeletionReasonSchema,
    videogame_id: VideogameIDSchema,
  })
  .meta({ deprecated: false })

export type DeletionObjectSchema = z.infer<typeof DeletionObjectSchema>

export const IncidentTypeSchema = z.enum([
  'league',
  'match',
  'player',
  'serie',
  'team',
  'tournament',
])

export type IncidentTypeSchema = z.infer<typeof IncidentTypeSchema>

export const DeletionIncidentSchema = z
  .strictObject({
    change_type: DeletionIncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: DeletionObjectSchema,
    type: IncidentTypeSchema,
  })
  .meta({ deprecated: false })

export type DeletionIncidentSchema = z.infer<typeof DeletionIncidentSchema>

export const IncidentSchema = z.xor([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
  DeletionIncidentSchema,
])

export type IncidentSchema = z.infer<typeof IncidentSchema>

export const ChangeIncidentsSchema = z.array(IncidentSchema)

export type ChangeIncidentsSchema = z.infer<typeof ChangeIncidentsSchema>

export const DeletionIncidentsSchema = z.array(DeletionIncidentSchema)

export type DeletionIncidentsSchema = z.infer<typeof DeletionIncidentsSchema>

export const Dota2AbilityIDSchema = z.int().min(1)

export type Dota2AbilityIDSchema = z.infer<typeof Dota2AbilityIDSchema>

export const Dota2AbilitySlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type Dota2AbilitySlugSchema = z.infer<typeof Dota2AbilitySlugSchema>

export const Dota2AbilityIDOrSlugSchema = z
  .xor([Dota2AbilityIDSchema, Dota2AbilitySlugSchema])
  .meta({ description: 'For Dota 2: an ability ID or slug' })

export type Dota2AbilityIDOrSlugSchema = z.infer<typeof Dota2AbilityIDOrSlugSchema>

export const Dota2HeroIDSchema = z.int().min(1)

export type Dota2HeroIDSchema = z.infer<typeof Dota2HeroIDSchema>

export const Dota2HeroSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type Dota2HeroSlugSchema = z.infer<typeof Dota2HeroSlugSchema>

export const Dota2HeroIDOrSlugSchema = z
  .xor([Dota2HeroIDSchema, Dota2HeroSlugSchema])
  .meta({ description: 'For Dota 2: a hero ID or slug' })

export type Dota2HeroIDOrSlugSchema = z.infer<typeof Dota2HeroIDOrSlugSchema>

export const Dota2ItemIDSchema = z.int().min(1)

export type Dota2ItemIDSchema = z.infer<typeof Dota2ItemIDSchema>

export const Dota2ItemSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type Dota2ItemSlugSchema = z.infer<typeof Dota2ItemSlugSchema>

export const Dota2ItemIDOrSlugSchema = z
  .xor([Dota2ItemIDSchema, Dota2ItemSlugSchema])
  .meta({ description: 'For Dota 2: an item ID or slug' })

export type Dota2ItemIDOrSlugSchema = z.infer<typeof Dota2ItemIDOrSlugSchema>

export const EsportLoLSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(1),
    name: z.literal('LoL'),
    series: BettingSeriesSchema,
    slug: z.literal('league-of-legends'),
  })
  .meta({ deprecated: false })

export type EsportLoLSchema = z.infer<typeof EsportLoLSchema>

export const EsportCSGOSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(3),
    name: z.literal('CS:GO'),
    series: BettingSeriesSchema,
    slug: z.literal('cs-go'),
  })
  .meta({ deprecated: false })

export type EsportCSGOSchema = z.infer<typeof EsportCSGOSchema>

export const EsportDota2Schema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(4),
    name: z.literal('Dota 2'),
    series: BettingSeriesSchema,
    slug: z.literal('dota-2'),
  })
  .meta({ deprecated: false })

export type EsportDota2Schema = z.infer<typeof EsportDota2Schema>

export const EsportOverwatchSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(14),
    name: z.literal('Overwatch'),
    series: BettingSeriesSchema,
    slug: z.literal('ow'),
  })
  .meta({ deprecated: false })

export type EsportOverwatchSchema = z.infer<typeof EsportOverwatchSchema>

export const EsportPUBGSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(20),
    name: z.literal('PUBG'),
    series: BettingSeriesSchema,
    slug: z.literal('pubg'),
  })
  .meta({ deprecated: false })

export type EsportPUBGSchema = z.infer<typeof EsportPUBGSchema>

export const EsportFortniteSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(21),
    name: z.literal('Fortnite'),
    series: BettingSeriesSchema,
    slug: z.literal('fortnite'),
  })
  .meta({ deprecated: false })

export type EsportFortniteSchema = z.infer<typeof EsportFortniteSchema>

export const EsportRocketLeagueSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(22),
    name: z.literal('Rocket League'),
    series: BettingSeriesSchema,
    slug: z.literal('rl'),
  })
  .meta({ deprecated: false })

export type EsportRocketLeagueSchema = z.infer<typeof EsportRocketLeagueSchema>

export const EsportCodmwSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(23),
    name: z.literal('Call of Duty'),
    series: BettingSeriesSchema,
    slug: z.literal('cod-mw'),
  })
  .meta({ deprecated: false })

export type EsportCodmwSchema = z.infer<typeof EsportCodmwSchema>

export const EsportR6siegeSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(24),
    name: z.literal('Rainbow 6 Siege'),
    series: BettingSeriesSchema,
    slug: z.literal('r6-siege'),
  })
  .meta({ deprecated: false })

export type EsportR6siegeSchema = z.infer<typeof EsportR6siegeSchema>

export const EsportFifaSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(25),
    name: z.literal('FIFA'),
    series: BettingSeriesSchema,
    slug: z.literal('fifa'),
  })
  .meta({ deprecated: false })

export type EsportFifaSchema = z.infer<typeof EsportFifaSchema>

export const EsportValorantSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(26),
    name: z.literal('Valorant'),
    series: BettingSeriesSchema,
    slug: z.literal('valorant'),
  })
  .meta({ deprecated: false })

export type EsportValorantSchema = z.infer<typeof EsportValorantSchema>

export const EsportSchema = z.xor([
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

export type EsportSchema = z.infer<typeof EsportSchema>

export const EsportsSchema = z.array(EsportSchema)

export type EsportsSchema = z.infer<typeof EsportsSchema>

export const EventBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type EventBeginAtSchema = z.infer<typeof EventBeginAtSchema>

export const EventEndAtSchema = z.iso.datetime({ offset: true }).min(1)

export type EventEndAtSchema = z.infer<typeof EventEndAtSchema>

export const EventIDSchema = z.int().min(1).meta({ deprecated: true })

export type EventIDSchema = z.infer<typeof EventIDSchema>

export const EventIsActiveSchema = z.boolean().meta({ description: 'Whether event is active' })

export type EventIsActiveSchema = z.infer<typeof EventIsActiveSchema>

export const EventStreamURLSchema = z.url()

export type EventStreamURLSchema = z.infer<typeof EventStreamURLSchema>

export const StandingLossesSchema = z.int().min(0)

export type StandingLossesSchema = z.infer<typeof StandingLossesSchema>

export const StandingTiesSchema = z
  .int()
  .min(1)
  .meta({ description: 'Only present if ties occured during the tournament' })

export type StandingTiesSchema = z.infer<typeof StandingTiesSchema>

export const MatchCountSchema = z.int().min(0)

export type MatchCountSchema = z.infer<typeof MatchCountSchema>

export const GroupStandingSchema = z
  .strictObject({
    losses: StandingLossesSchema,
    rank: StandingRankSchema,
    team: BaseTeamSchema,
    ties: StandingTiesSchema.exactOptional(),
    total: MatchCountSchema,
    wins: MatchCountSchema,
  })
  .meta({ deprecated: false })

export type GroupStandingSchema = z.infer<typeof GroupStandingSchema>

export const IncidentsSchema = z.array(IncidentSchema)

export type IncidentsSchema = z.infer<typeof IncidentsSchema>

export const LeagueIDOrSlugSchema = z
  .xor([LeagueIDSchema, LeagueSlugSchema])
  .meta({ description: 'A league ID or slug' })

export type LeagueIDOrSlugSchema = z.infer<typeof LeagueIDOrSlugSchema>

export const LeaguesSchema = z.array(LeagueSchema)

export type LeaguesSchema = z.infer<typeof LeaguesSchema>

export const LiveBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type LiveBeginAtSchema = z.infer<typeof LiveBeginAtSchema>

export const LiveExpectedBeginAtSchema = z.iso.datetime({ offset: true }).min(1)

export type LiveExpectedBeginAtSchema = z.infer<typeof LiveExpectedBeginAtSchema>

export const LiveLastActiveSchema = z
  .int()
  .min(0)
  .meta({ description: 'Timestamp in milliseconds (since January 1, 1970 00:00:00 UTC)' })

export type LiveLastActiveSchema = z.infer<typeof LiveLastActiveSchema>

export const LiveIsOpenSchema = z.boolean().meta({ description: 'Whether live is open' })

export type LiveIsOpenSchema = z.infer<typeof LiveIsOpenSchema>

export const LiveTypeSchema = z.enum(['events', 'frames'])

export type LiveTypeSchema = z.infer<typeof LiveTypeSchema>

export const LiveUrlSchema = z.url()

export type LiveUrlSchema = z.infer<typeof LiveUrlSchema>

export const LiveEndpointSchema = z
  .strictObject({
    begin_at: LiveBeginAtSchema.nullable().meta({ deprecated: false }),
    expected_begin_at: LiveExpectedBeginAtSchema.nullable().meta({ deprecated: false }),
    last_active: LiveLastActiveSchema.nullable().meta({ deprecated: false }),
    match_id: MatchIDSchema,
    open: LiveIsOpenSchema,
    type: LiveTypeSchema,
    url: LiveUrlSchema,
  })
  .meta({ deprecated: false })

export type LiveEndpointSchema = z.infer<typeof LiveEndpointSchema>

export const LiveEndpointsSchema = z.array(LiveEndpointSchema)

export type LiveEndpointsSchema = z.infer<typeof LiveEndpointsSchema>

export const VideogameSlugSchema = z
  .enum([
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
  ])
  .meta({ description: 'A videogame slug' })

export type VideogameSlugSchema = z.infer<typeof VideogameSlugSchema>

export const LiveEventSchema = z
  .strictObject({
    begin_at: EventBeginAtSchema.nullable().meta({ deprecated: true }),
    end_at: EventEndAtSchema.nullable().meta({ deprecated: true }),
    game: VideogameSlugSchema,
    id: EventIDSchema,
    is_active: EventIsActiveSchema,
    stream_url: EventStreamURLSchema.nullable().meta({ deprecated: false }),
    tournament_id: TournamentIDSchema,
  })
  .meta({ deprecated: false })

export type LiveEventSchema = z.infer<typeof LiveEventSchema>

export const LiveSchema = z
  .strictObject({
    endpoints: LiveEndpointsSchema,
    event: LiveEventSchema.nullable().meta({ deprecated: true }),
    match: MatchSchema,
  })
  .meta({ deprecated: false })

export type LiveSchema = z.infer<typeof LiveSchema>

export const LivesSchema = z.array(LiveSchema)

export type LivesSchema = z.infer<typeof LivesSchema>

export const LoLChampionIDSchema = z.int().min(1)

export type LoLChampionIDSchema = z.infer<typeof LoLChampionIDSchema>

export const LoLItemIDSchema = z.int().min(1)

export type LoLItemIDSchema = z.infer<typeof LoLItemIDSchema>

export const LoLMasteryIDSchema = z.int().min(1)

export type LoLMasteryIDSchema = z.infer<typeof LoLMasteryIDSchema>

export const LoLRuneIDSchema = z.int().min(1)

export type LoLRuneIDSchema = z.infer<typeof LoLRuneIDSchema>

export const LoLSpellIDSchema = z.int().min(1)

export type LoLSpellIDSchema = z.infer<typeof LoLSpellIDSchema>

export const LoLVersionNameSchema = z.int().min(1)

export type LoLVersionNameSchema = z.infer<typeof LoLVersionNameSchema>

export const MatchIDOrSlugSchema = z
  .xor([MatchIDSchema, MatchSlugSchema])
  .meta({ description: 'A match ID or slug' })

export type MatchIDOrSlugSchema = z.infer<typeof MatchIDOrSlugSchema>

export const MatchOpponentBasePlayerSchema = z
  .strictObject({
    birth_year: PlayerBirthYearSchema.nullable().meta({ deprecated: false }),
    birthday: PlayerBirthdaySchema.nullable().meta({ deprecated: false }),
    current_videogame: CurrentVideogameSchema,
    first_name: PlayerFirstNameSchema.nullable().meta({ deprecated: false }),
    hometown: PlayerHometownSchema.nullable().meta({ deprecated: false }),
    id: PlayerIDSchema,
    image_url: PlayerImageURLSchema.nullable().meta({ deprecated: false }),
    last_name: PlayerLastNameSchema.nullable().meta({ deprecated: false }),
    name: PlayerNameSchema,
    nationality: PlayerNationalitySchema.nullable().meta({ deprecated: false }),
    role: PlayerRoleSlugSchema.nullable().meta({ deprecated: false }),
    slug: PlayerSlugSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type MatchOpponentBasePlayerSchema = z.infer<typeof MatchOpponentBasePlayerSchema>

export const MatchOpponentBasePlayersSchema = z
  .array(MatchOpponentBasePlayerSchema)
  .meta({ description: 'A list of players' })

export type MatchOpponentBasePlayersSchema = z.infer<typeof MatchOpponentBasePlayersSchema>

export const OpponentTypeTeamSchema = z.literal('Team')

export type OpponentTypeTeamSchema = z.infer<typeof OpponentTypeTeamSchema>

export const TeamsSchema = z.array(TeamSchema).meta({ description: 'A list of teams' })

export type TeamsSchema = z.infer<typeof TeamsSchema>

export const MatchTeamOpponentsObjectSchema = z
  .strictObject({ opponent_type: OpponentTypeTeamSchema, opponents: TeamsSchema })
  .meta({ deprecated: false })

export type MatchTeamOpponentsObjectSchema = z.infer<typeof MatchTeamOpponentsObjectSchema>

export const OpponentTypePlayerSchema = z.literal('Player')

export type OpponentTypePlayerSchema = z.infer<typeof OpponentTypePlayerSchema>

export const MatchPlayerOpponentsObjectSchema = z
  .strictObject({
    opponent_type: OpponentTypePlayerSchema,
    opponents: MatchOpponentBasePlayersSchema,
  })
  .meta({ deprecated: false })

export type MatchPlayerOpponentsObjectSchema = z.infer<typeof MatchPlayerOpponentsObjectSchema>

export const MatchOpponentsObjectSchema = z.xor([
  MatchTeamOpponentsObjectSchema,
  MatchPlayerOpponentsObjectSchema,
])

export type MatchOpponentsObjectSchema = z.infer<typeof MatchOpponentsObjectSchema>

export const MatchesSchema = z.array(MatchSchema)

export type MatchesSchema = z.infer<typeof MatchesSchema>

export const OwHeroIDSchema = z.int().min(1)

export type OwHeroIDSchema = z.infer<typeof OwHeroIDSchema>

export const OwHeroSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type OwHeroSlugSchema = z.infer<typeof OwHeroSlugSchema>

export const OwHeroIDOrSlugSchema = z
  .xor([OwHeroIDSchema, OwHeroSlugSchema])
  .meta({ description: 'For Overwatch: a hero ID or slug' })

export type OwHeroIDOrSlugSchema = z.infer<typeof OwHeroIDOrSlugSchema>

export const OwMapIDSchema = z.int().min(1)

export type OwMapIDSchema = z.infer<typeof OwMapIDSchema>

export const OwMapSlugSchema = z
  .string()
  .regex(/^[a-z0-9_-]+$/)
  .min(1)

export type OwMapSlugSchema = z.infer<typeof OwMapSlugSchema>

export const OwMapIDOrSlugSchema = z
  .xor([OwMapIDSchema, OwMapSlugSchema])
  .meta({ description: 'For Overwatch: a map ID or slug' })

export type OwMapIDOrSlugSchema = z.infer<typeof OwMapIDOrSlugSchema>

export const PlayerIDOrSlugSchema = z
  .xor([PlayerIDSchema, PlayerSlugSchema])
  .meta({ description: 'A player ID or slug' })

export type PlayerIDOrSlugSchema = z.infer<typeof PlayerIDOrSlugSchema>

export const PlayersSchema = z.array(PlayerSchema)

export type PlayersSchema = z.infer<typeof PlayersSchema>

export const SerieIDOrSlugSchema = z
  .xor([SerieIDSchema, SerieSlugSchema])
  .meta({ description: 'A serie ID or slug' })

export type SerieIDOrSlugSchema = z.infer<typeof SerieIDOrSlugSchema>

export const SeriesSchema = z.array(SerieSchema)

export type SeriesSchema = z.infer<typeof SeriesSchema>

export const ShortTournamentSchema = z
  .strictObject({
    begin_at: TournamentBeginAtSchema.nullable().meta({ deprecated: false }),
    end_at: TournamentEndAtSchema.nullable().meta({ deprecated: false }),
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: TournamentPrizepoolSchema.nullable().meta({ deprecated: false }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: OpponentIDSchema.nullable().meta({ deprecated: false }),
    winner_type: OpponentTypeSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type ShortTournamentSchema = z.infer<typeof ShortTournamentSchema>

export const ShortTournamentsSchema = z.array(ShortTournamentSchema)

export type ShortTournamentsSchema = z.infer<typeof ShortTournamentsSchema>

export const ShortVideogameVersionsSchema = z.array(ShortVideogameVersionSchema)

export type ShortVideogameVersionsSchema = z.infer<typeof ShortVideogameVersionsSchema>

export const StandingSchema = z.xor([BracketStandingSchema, GroupStandingSchema])

export type StandingSchema = z.infer<typeof StandingSchema>

export const StandingsSchema = z.array(StandingSchema)

export type StandingsSchema = z.infer<typeof StandingsSchema>

export const TeamIDOrSlugSchema = z
  .xor([TeamIDSchema, TeamSlugSchema])
  .meta({ description: 'A team ID or slug' })

export type TeamIDOrSlugSchema = z.infer<typeof TeamIDOrSlugSchema>

export const TournamentIDOrSlugSchema = z
  .xor([TournamentIDSchema, TournamentSlugSchema])
  .meta({ description: 'A tournament ID or slug' })

export type TournamentIDOrSlugSchema = z.infer<typeof TournamentIDOrSlugSchema>

export const TournamentPlayerRostersSchema = z
  .strictObject({ rosters: PlayersSchema, type: OpponentTypePlayerSchema })
  .meta({ description: 'Rosters for a tournament with player participants', deprecated: false })

export type TournamentPlayerRostersSchema = z.infer<typeof TournamentPlayerRostersSchema>

export const TournamentTeamRostersSchema = z
  .strictObject({ rosters: TeamsSchema, type: OpponentTypeTeamSchema })
  .meta({ description: 'Rosters for a tournament with team participants', deprecated: false })

export type TournamentTeamRostersSchema = z.infer<typeof TournamentTeamRostersSchema>

export const TournamentRostersSchema = z.xor([
  TournamentTeamRostersSchema,
  TournamentPlayerRostersSchema,
])

export type TournamentRostersSchema = z.infer<typeof TournamentRostersSchema>

export const VideogameLeagueSchema = z
  .strictObject({
    id: LeagueIDSchema,
    image_url: LeagueImageURLSchema.nullable().meta({ deprecated: false }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: LeagueURLSchema.nullable().meta({ deprecated: false }),
  })
  .meta({ deprecated: false })

export type VideogameLeagueSchema = z.infer<typeof VideogameLeagueSchema>

export const VideogameLeaguesSchema = z.array(VideogameLeagueSchema)

export type VideogameLeaguesSchema = z.infer<typeof VideogameLeaguesSchema>

export const VideogameLoLSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(1),
    leagues: VideogameLeaguesSchema,
    name: z.literal('LoL'),
    slug: z.literal('league-of-legends'),
  })
  .meta({ deprecated: false })

export type VideogameLoLSchema = z.infer<typeof VideogameLoLSchema>

export const VideogameCSGOSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(3),
    leagues: VideogameLeaguesSchema,
    name: z.literal('CS:GO'),
    slug: z.literal('cs-go'),
  })
  .meta({ deprecated: false })

export type VideogameCSGOSchema = z.infer<typeof VideogameCSGOSchema>

export const VideogameDota2Schema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(4),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Dota 2'),
    slug: z.literal('dota-2'),
  })
  .meta({ deprecated: false })

export type VideogameDota2Schema = z.infer<typeof VideogameDota2Schema>

export const VideogameOverwatchSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(14),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Overwatch'),
    slug: z.literal('ow'),
  })
  .meta({ deprecated: false })

export type VideogameOverwatchSchema = z.infer<typeof VideogameOverwatchSchema>

export const VideogamePUBGSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(20),
    leagues: VideogameLeaguesSchema,
    name: z.literal('PUBG'),
    slug: z.literal('pubg'),
  })
  .meta({ deprecated: false })

export type VideogamePUBGSchema = z.infer<typeof VideogamePUBGSchema>

export const VideogameRocketLeagueSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(22),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Rocket League'),
    slug: z.literal('rl'),
  })
  .meta({ deprecated: false })

export type VideogameRocketLeagueSchema = z.infer<typeof VideogameRocketLeagueSchema>

export const VideogameCodmwSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(23),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Call of Duty'),
    slug: z.literal('cod-mw'),
  })
  .meta({ deprecated: false })

export type VideogameCodmwSchema = z.infer<typeof VideogameCodmwSchema>

export const VideogameR6siegeSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(24),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Rainbow 6 Siege'),
    slug: z.literal('r6-siege'),
  })
  .meta({ deprecated: false })

export type VideogameR6siegeSchema = z.infer<typeof VideogameR6siegeSchema>

export const VideogameFifaSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(25),
    leagues: VideogameLeaguesSchema,
    name: z.literal('FIFA'),
    slug: z.literal('fifa'),
  })
  .meta({ deprecated: false })

export type VideogameFifaSchema = z.infer<typeof VideogameFifaSchema>

export const VideogameValorantSchema = z
  .strictObject({
    current_version: VideogameVersionSchema.nullable().meta({ deprecated: false }),
    id: z.literal(26),
    leagues: VideogameLeaguesSchema,
    name: z.literal('Valorant'),
    slug: z.literal('valorant'),
  })
  .meta({ deprecated: false })

export type VideogameValorantSchema = z.infer<typeof VideogameValorantSchema>

export const VideogameSchema = z.xor([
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

export type VideogameSchema = z.infer<typeof VideogameSchema>

export const VideogameIDOrSlugSchema = z
  .xor([VideogameIDSchema, VideogameSlugSchema])
  .meta({ description: 'A videogame ID or slug' })

export type VideogameIDOrSlugSchema = z.infer<typeof VideogameIDOrSlugSchema>

export const VideogamesSchema = z.array(VideogameSchema)

export type VideogamesSchema = z.infer<typeof VideogamesSchema>

export const FilterOverBracketsSchema = z
  .strictObject({
    begin_at: z.array(MatchBeginAtSchema).min(1).exactOptional(),
    detailed_stats: MatchDetailedStatsSchema.exactOptional(),
    draw: MatchIsDrawSchema.exactOptional(),
    end_at: z.array(MatchEndAtSchema).min(1).exactOptional(),
    forfeit: MatchIsForfeitSchema.exactOptional(),
    game_advantage: z.array(OpponentIDSchema).min(1).exactOptional(),
    id: z.array(MatchIDSchema).min(1).exactOptional(),
    live_embed_url: z.array(MatchEmbedLiveVideoURLDeprecatedSchema).min(1).exactOptional(),
    match_type: z.array(MatchTypeSchema).min(1).exactOptional(),
    modified_at: z.array(MatchModifiedAtSchema).min(1).exactOptional(),
    name: z.array(MatchNameSchema).min(1).exactOptional(),
    number_of_games: z.array(GameCountSchema).min(1).exactOptional(),
    official_stream_url: z.array(MatchOfficialStreamURLSchema).min(1).exactOptional(),
    original_scheduled_at: z.array(MatchOriginalScheduledAtSchema).min(1).exactOptional(),
    scheduled_at: z.array(MatchScheduledAtSchema).min(1).exactOptional(),
    slug: z.array(MatchSlugSchema).min(1).exactOptional(),
    status: z.array(MatchStatusSchema).min(1).exactOptional(),
    tournament_id: z.array(TournamentIDSchema).min(1).exactOptional(),
    winner_id: z.array(OpponentIDSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverBracketsSchema = z.infer<typeof FilterOverBracketsSchema>

export const FilterOverLeaguesSchema = z
  .strictObject({
    id: z.array(LeagueIDSchema).min(1).exactOptional(),
    modified_at: z.array(LeagueModifiedAtSchema).min(1).exactOptional(),
    name: z.array(LeagueNameSchema).min(1).exactOptional(),
    slug: z.array(LeagueSlugSchema).min(1).exactOptional(),
    url: z.array(LeagueURLSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverLeaguesSchema = z.infer<typeof FilterOverLeaguesSchema>

export const FilterOverMatchesSchema = z
  .strictObject({
    begin_at: z.array(MatchBeginAtSchema).min(1).exactOptional(),
    detailed_stats: MatchDetailedStatsSchema.exactOptional(),
    draw: MatchIsDrawSchema.exactOptional(),
    end_at: z.array(MatchEndAtSchema).min(1).exactOptional(),
    finished: z.boolean().exactOptional(),
    forfeit: MatchIsForfeitSchema.exactOptional(),
    future: z.boolean().exactOptional(),
    id: z.array(MatchIDSchema).min(1).exactOptional(),
    league_id: z.array(LeagueIDSchema).min(1).exactOptional(),
    match_type: z.array(MatchTypeSchema).min(1).exactOptional(),
    modified_at: z.array(MatchModifiedAtSchema).min(1).exactOptional(),
    name: z.array(MatchNameSchema).min(1).exactOptional(),
    not_started: z.boolean().exactOptional(),
    number_of_games: z.array(GameCountSchema).min(1).exactOptional(),
    opponent_id: z.array(TeamIDOrSlugSchema).min(1).exactOptional(),
    past: z.boolean().exactOptional(),
    running: z.boolean().exactOptional(),
    scheduled_at: z.array(MatchScheduledAtSchema).min(1).exactOptional(),
    serie_id: z.array(SerieIDSchema).min(1).exactOptional(),
    slug: z.array(MatchSlugSchema).min(1).exactOptional(),
    status: z.array(MatchStatusSchema).min(1).exactOptional(),
    tournament_id: z.array(TournamentIDSchema).min(1).exactOptional(),
    unscheduled: z.boolean().exactOptional(),
    videogame: z.array(VideogameIDOrSlugSchema).min(1).exactOptional(),
    winner_id: z.array(OpponentIDSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverMatchesSchema = z.infer<typeof FilterOverMatchesSchema>

export const FilterOverPlayersSchema = z
  .strictObject({
    birth_year: z.array(PlayerBirthYearSchema).min(1).exactOptional(),
    birthday: z.array(PlayerBirthdaySchema).min(1).exactOptional(),
    first_name: z.array(PlayerFirstNameSchema).min(1).exactOptional(),
    hometown: z.array(PlayerHometownSchema).min(1).exactOptional(),
    id: z.array(PlayerIDSchema).min(1).exactOptional(),
    last_name: z.array(PlayerLastNameSchema).min(1).exactOptional(),
    name: z.array(PlayerNameSchema).min(1).exactOptional(),
    nationality: z.array(PlayerNationalitySchema).min(1).exactOptional(),
    role: z.array(PlayerRoleSlugSchema).min(1).exactOptional(),
    slug: z.array(PlayerSlugSchema).min(1).exactOptional(),
    team_id: z.array(TeamIDSchema).min(1).exactOptional(),
    videogame_id: z.array(VideogameIDSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverPlayersSchema = z.infer<typeof FilterOverPlayersSchema>

export const FilterOverSeriesSchema = z
  .strictObject({
    begin_at: z.array(SerieBeginAtSchema).min(1).exactOptional(),
    description: z.array(SerieDescriptionSchema).min(1).exactOptional(),
    end_at: z.array(SerieEndAtSchema).min(1).exactOptional(),
    id: z.array(SerieIDSchema).min(1).exactOptional(),
    league_id: z.array(LeagueIDSchema).min(1).exactOptional(),
    modified_at: z.array(SerieModifiedAtSchema).min(1).exactOptional(),
    name: z.array(SerieNameSchema).min(1).exactOptional(),
    season: z.array(SerieSeasonSchema).min(1).exactOptional(),
    slug: z.array(SerieSlugSchema).min(1).exactOptional(),
    tier: z.array(SerieTierSchema).min(1).exactOptional(),
    winner_id: z.array(OpponentIDSchema).min(1).exactOptional(),
    winner_type: z.array(OpponentTypeSchema).min(1).exactOptional(),
    year: z.array(SerieYearSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverSeriesSchema = z.infer<typeof FilterOverSeriesSchema>

export const FilterOverShortTournamentsSchema = z
  .strictObject({
    begin_at: z.array(TournamentBeginAtSchema).min(1).exactOptional(),
    end_at: z.array(TournamentEndAtSchema).min(1).exactOptional(),
    id: z.array(TournamentIDSchema).min(1).exactOptional(),
    live_supported: TournamentLiveSupportedSchema.exactOptional(),
    modified_at: z.array(TournamentModifiedAtSchema).min(1).exactOptional(),
    name: z.array(TournamentNameSchema).min(1).exactOptional(),
    prizepool: z.array(TournamentPrizepoolSchema).min(1).exactOptional(),
    serie_id: z.array(SerieIDSchema).min(1).exactOptional(),
    slug: z.array(TournamentSlugSchema).min(1).exactOptional(),
    winner_id: z.array(OpponentIDSchema).min(1).exactOptional(),
    winner_type: z.array(OpponentTypeSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverShortTournamentsSchema = z.infer<typeof FilterOverShortTournamentsSchema>

export const FilterOverShortVideogameVersionsSchema = z
  .strictObject({
    current: VideogameVersionIsCurrentSchema.exactOptional(),
    name: z.array(VideogameVersionSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverShortVideogameVersionsSchema = z.infer<
  typeof FilterOverShortVideogameVersionsSchema
>

export const FilterOverTeamsSchema = z
  .strictObject({
    acronym: z.array(TeamAcronymSchema).min(1).exactOptional(),
    id: z.array(TeamIDSchema).min(1).exactOptional(),
    location: z.array(TeamLocationSchema).min(1).exactOptional(),
    modified_at: z.array(TeamModifiedAtSchema).min(1).exactOptional(),
    name: z.array(TeamNameSchema).min(1).exactOptional(),
    slug: z.array(TeamSlugSchema).min(1).exactOptional(),
    videogame_id: z.array(VideogameIDSchema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type FilterOverTeamsSchema = z.infer<typeof FilterOverTeamsSchema>

export const RangeOverBracketsSchema = z
  .strictObject({
    begin_at: z.array(MatchBeginAtSchema).length(2).exactOptional(),
    detailed_stats: z.array(MatchDetailedStatsSchema).length(2).exactOptional(),
    draw: z.array(MatchIsDrawSchema).length(2).exactOptional(),
    end_at: z.array(MatchEndAtSchema).length(2).exactOptional(),
    forfeit: z.array(MatchIsForfeitSchema).length(2).exactOptional(),
    game_advantage: z.array(OpponentIDSchema).length(2).exactOptional(),
    id: z.array(MatchIDSchema).length(2).exactOptional(),
    live_embed_url: z.array(MatchEmbedLiveVideoURLDeprecatedSchema).length(2).exactOptional(),
    match_type: z.array(MatchTypeSchema).length(2).exactOptional(),
    modified_at: z.array(MatchModifiedAtSchema).length(2).exactOptional(),
    name: z.array(MatchNameSchema).length(2).exactOptional(),
    number_of_games: z.array(GameCountSchema).length(2).exactOptional(),
    official_stream_url: z.array(MatchOfficialStreamURLSchema).length(2).exactOptional(),
    original_scheduled_at: z.array(MatchOriginalScheduledAtSchema).length(2).exactOptional(),
    scheduled_at: z.array(MatchScheduledAtSchema).length(2).exactOptional(),
    slug: z.array(MatchSlugSchema).length(2).exactOptional(),
    status: z.array(MatchStatusSchema).length(2).exactOptional(),
    tournament_id: z.array(TournamentIDSchema).length(2).exactOptional(),
    winner_id: z.array(OpponentIDSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverBracketsSchema = z.infer<typeof RangeOverBracketsSchema>

export const RangeOverLeaguesSchema = z
  .strictObject({
    id: z.array(LeagueIDSchema).length(2).exactOptional(),
    modified_at: z.array(LeagueModifiedAtSchema).length(2).exactOptional(),
    name: z.array(LeagueNameSchema).length(2).exactOptional(),
    slug: z.array(LeagueSlugSchema).length(2).exactOptional(),
    url: z.array(LeagueURLSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverLeaguesSchema = z.infer<typeof RangeOverLeaguesSchema>

export const RangeOverMatchesSchema = z
  .strictObject({
    begin_at: z.array(MatchBeginAtSchema).length(2).exactOptional(),
    detailed_stats: z.array(MatchDetailedStatsSchema).length(2).exactOptional(),
    draw: z.array(MatchIsDrawSchema).length(2).exactOptional(),
    end_at: z.array(MatchEndAtSchema).length(2).exactOptional(),
    forfeit: z.array(MatchIsForfeitSchema).length(2).exactOptional(),
    id: z.array(MatchIDSchema).length(2).exactOptional(),
    match_type: z.array(MatchTypeSchema).length(2).exactOptional(),
    modified_at: z.array(MatchModifiedAtSchema).length(2).exactOptional(),
    name: z.array(MatchNameSchema).length(2).exactOptional(),
    number_of_games: z.array(GameCountSchema).length(2).exactOptional(),
    scheduled_at: z.array(MatchScheduledAtSchema).length(2).exactOptional(),
    slug: z.array(MatchSlugSchema).length(2).exactOptional(),
    status: z.array(MatchStatusSchema).length(2).exactOptional(),
    tournament_id: z.array(TournamentIDSchema).length(2).exactOptional(),
    winner_id: z.array(OpponentIDSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverMatchesSchema = z.infer<typeof RangeOverMatchesSchema>

export const RangeOverPlayersSchema = z
  .strictObject({
    birth_year: z.array(PlayerBirthYearSchema).length(2).exactOptional(),
    birthday: z.array(PlayerBirthdaySchema).length(2).exactOptional(),
    first_name: z.array(PlayerFirstNameSchema).length(2).exactOptional(),
    hometown: z.array(PlayerHometownSchema).length(2).exactOptional(),
    id: z.array(PlayerIDSchema).length(2).exactOptional(),
    last_name: z.array(PlayerLastNameSchema).length(2).exactOptional(),
    name: z.array(PlayerNameSchema).length(2).exactOptional(),
    nationality: z.array(PlayerNationalitySchema).length(2).exactOptional(),
    role: z.array(PlayerRoleSlugSchema).length(2).exactOptional(),
    slug: z.array(PlayerSlugSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverPlayersSchema = z.infer<typeof RangeOverPlayersSchema>

export const RangeOverSeriesSchema = z
  .strictObject({
    begin_at: z.array(SerieBeginAtSchema).length(2).exactOptional(),
    description: z.array(SerieDescriptionSchema).length(2).exactOptional(),
    end_at: z.array(SerieEndAtSchema).length(2).exactOptional(),
    id: z.array(SerieIDSchema).length(2).exactOptional(),
    league_id: z.array(LeagueIDSchema).length(2).exactOptional(),
    modified_at: z.array(SerieModifiedAtSchema).length(2).exactOptional(),
    name: z.array(SerieNameSchema).length(2).exactOptional(),
    season: z.array(SerieSeasonSchema).length(2).exactOptional(),
    slug: z.array(SerieSlugSchema).length(2).exactOptional(),
    tier: z.array(SerieTierSchema).length(2).exactOptional(),
    winner_id: z.array(OpponentIDSchema).length(2).exactOptional(),
    winner_type: z.array(OpponentTypeSchema).length(2).exactOptional(),
    year: z.array(SerieYearSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverSeriesSchema = z.infer<typeof RangeOverSeriesSchema>

export const RangeOverShortTournamentsSchema = z
  .strictObject({
    begin_at: z.array(TournamentBeginAtSchema).length(2).exactOptional(),
    end_at: z.array(TournamentEndAtSchema).length(2).exactOptional(),
    id: z.array(TournamentIDSchema).length(2).exactOptional(),
    modified_at: z.array(TournamentModifiedAtSchema).length(2).exactOptional(),
    name: z.array(TournamentNameSchema).length(2).exactOptional(),
    prizepool: z.array(TournamentPrizepoolSchema).length(2).exactOptional(),
    serie_id: z.array(SerieIDSchema).length(2).exactOptional(),
    slug: z.array(TournamentSlugSchema).length(2).exactOptional(),
    winner_id: z.array(OpponentIDSchema).length(2).exactOptional(),
    winner_type: z.array(OpponentTypeSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverShortTournamentsSchema = z.infer<typeof RangeOverShortTournamentsSchema>

export const RangeOverShortVideogameVersionsSchema = z
  .strictObject({
    current: z.array(VideogameVersionIsCurrentSchema).length(2).exactOptional(),
    name: z.array(VideogameVersionSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverShortVideogameVersionsSchema = z.infer<
  typeof RangeOverShortVideogameVersionsSchema
>

export const RangeOverTeamsSchema = z
  .strictObject({
    acronym: z.array(TeamAcronymSchema).length(2).exactOptional(),
    id: z.array(TeamIDSchema).length(2).exactOptional(),
    location: z.array(TeamLocationSchema).length(2).exactOptional(),
    modified_at: z.array(TeamModifiedAtSchema).length(2).exactOptional(),
    name: z.array(TeamNameSchema).length(2).exactOptional(),
    slug: z.array(TeamSlugSchema).length(2).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type RangeOverTeamsSchema = z.infer<typeof RangeOverTeamsSchema>

export const SearchOverBracketsSchema = z
  .strictObject({
    live_embed_url: MatchEmbedLiveVideoURLDeprecatedSchema.exactOptional(),
    match_type: MatchTypeSchema.exactOptional(),
    name: MatchNameSchema.exactOptional(),
    official_stream_url: MatchOfficialStreamURLSchema.exactOptional(),
    slug: MatchSlugSchema.exactOptional(),
    status: MatchStatusSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverBracketsSchema = z.infer<typeof SearchOverBracketsSchema>

export const SearchOverLeaguesSchema = z
  .strictObject({
    name: LeagueNameSchema.exactOptional(),
    slug: LeagueSlugSchema.exactOptional(),
    url: LeagueURLSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverLeaguesSchema = z.infer<typeof SearchOverLeaguesSchema>

export const SearchOverMatchesSchema = z
  .strictObject({
    match_type: MatchTypeSchema.exactOptional(),
    name: MatchNameSchema.exactOptional(),
    slug: MatchSlugSchema.exactOptional(),
    status: MatchStatusSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverMatchesSchema = z.infer<typeof SearchOverMatchesSchema>

export const SearchOverPlayersSchema = z
  .strictObject({
    birthday: PlayerBirthdaySchema.exactOptional(),
    first_name: PlayerFirstNameSchema.exactOptional(),
    hometown: PlayerHometownSchema.exactOptional(),
    last_name: PlayerLastNameSchema.exactOptional(),
    name: PlayerNameSchema.exactOptional(),
    nationality: PlayerNationalitySchema.exactOptional(),
    role: PlayerRoleSlugSchema.exactOptional(),
    slug: PlayerSlugSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverPlayersSchema = z.infer<typeof SearchOverPlayersSchema>

export const SearchOverSeriesSchema = z
  .strictObject({
    description: SerieDescriptionSchema.exactOptional(),
    name: SerieNameSchema.exactOptional(),
    season: SerieSeasonSchema.exactOptional(),
    slug: SerieSlugSchema.exactOptional(),
    tier: SerieTierSchema.exactOptional(),
    winner_type: OpponentTypeSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverSeriesSchema = z.infer<typeof SearchOverSeriesSchema>

export const SearchOverShortTournamentsSchema = z
  .strictObject({
    name: TournamentNameSchema.exactOptional(),
    prizepool: TournamentPrizepoolSchema.exactOptional(),
    slug: TournamentSlugSchema.exactOptional(),
    winner_type: OpponentTypeSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverShortTournamentsSchema = z.infer<typeof SearchOverShortTournamentsSchema>

export const SearchOverShortVideogameVersionsSchema = z
  .strictObject({ name: VideogameVersionSchema.exactOptional() })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverShortVideogameVersionsSchema = z.infer<
  typeof SearchOverShortVideogameVersionsSchema
>

export const SearchOverTeamsSchema = z
  .strictObject({
    acronym: TeamAcronymSchema.exactOptional(),
    location: TeamLocationSchema.exactOptional(),
    name: TeamNameSchema.exactOptional(),
    slug: TeamSlugSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type SearchOverTeamsSchema = z.infer<typeof SearchOverTeamsSchema>

export const SortOverBracketsSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverBracketsSchema = z.infer<typeof SortOverBracketsSchema>

export const SortOverLeaguesSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverLeaguesSchema = z.infer<typeof SortOverLeaguesSchema>

export const SortOverMatchesSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverMatchesSchema = z.infer<typeof SortOverMatchesSchema>

export const SortOverPlayersSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverPlayersSchema = z.infer<typeof SortOverPlayersSchema>

export const SortOverSeriesSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverSeriesSchema = z.infer<typeof SortOverSeriesSchema>

export const SortOverShortTournamentsSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverShortTournamentsSchema = z.infer<typeof SortOverShortTournamentsSchema>

export const SortOverShortVideogameVersionsSchema = z
  .array(z.enum(['current', '-current', 'name', '-name']))
  .min(1)

export type SortOverShortVideogameVersionsSchema = z.infer<
  typeof SortOverShortVideogameVersionsSchema
>

export const SortOverTeamsSchema = z
  .array(
    z.enum([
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
  )
  .min(1)

export type SortOverTeamsSchema = z.infer<typeof SortOverTeamsSchema>

export const TypeOverAdditionIncidentsSchema = z
  .array(z.enum(['league', 'match', 'player', 'serie', 'team', 'tournament']))
  .min(1)

export type TypeOverAdditionIncidentsSchema = z.infer<typeof TypeOverAdditionIncidentsSchema>

export const TypeOverChangeIncidentsSchema = z
  .array(z.enum(['league', 'match', 'player', 'serie', 'team', 'tournament']))
  .min(1)

export type TypeOverChangeIncidentsSchema = z.infer<typeof TypeOverChangeIncidentsSchema>

export const TypeOverDeletionIncidentsSchema = z
  .array(z.enum(['league', 'match', 'player', 'serie', 'team', 'tournament']))
  .min(1)

export type TypeOverDeletionIncidentsSchema = z.infer<typeof TypeOverDeletionIncidentsSchema>

export const TypeOverIncidentsSchema = z
  .array(z.enum(['league', 'match', 'player', 'serie', 'team', 'tournament']))
  .min(1)

export type TypeOverIncidentsSchema = z.infer<typeof TypeOverIncidentsSchema>

export const VideogameOverAdditionIncidentsSchema = z.array(VideogameIDOrSlugSchema).min(1)

export type VideogameOverAdditionIncidentsSchema = z.infer<
  typeof VideogameOverAdditionIncidentsSchema
>

export const VideogameOverChangeIncidentsSchema = z.array(VideogameIDOrSlugSchema).min(1)

export type VideogameOverChangeIncidentsSchema = z.infer<typeof VideogameOverChangeIncidentsSchema>

export const VideogameOverDeletionIncidentsSchema = z.array(VideogameIDOrSlugSchema).min(1)

export type VideogameOverDeletionIncidentsSchema = z.infer<
  typeof VideogameOverDeletionIncidentsSchema
>

export const VideogameOverIncidentsSchema = z.array(VideogameIDOrSlugSchema).min(1)

export type VideogameOverIncidentsSchema = z.infer<typeof VideogameOverIncidentsSchema>
