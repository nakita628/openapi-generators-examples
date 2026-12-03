import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArenaStatusNameSchema,
  ArenaTournamentFullSchema,
  ArenaTournamentsSchema,
  BroadcastByUserSchema,
  BroadcastPgnPushSchema,
  BroadcastRoundSchema,
  BroadcastTopSchema,
  BroadcastWithLastRoundSchema,
  BroadcastWithRoundsAndFullGroupSchema,
  BulkPairingSchema,
  ChallengeJsonSchema,
  ChallengeOpenJsonSchema,
  CloudEvalSchema,
  CrosstableSchema,
  ExternalEngineRegistrationSchema,
  ExternalEngineSchema,
  ExternalEngineWorkSchema,
  FIDEPlayerRatingsSchema,
  FIDEPlayerSchema,
  FlairSchema,
  GameColorSchema,
  GameJsonSchema,
  GamePgnSchema,
  GameSourceSchema,
  GameStatusSchema,
  LeaderboardSchema,
  LightUserOnlineSchema,
  LightUserSchema,
  OkSchema,
  PatronColorSchema,
  PatronSchema,
  PerfStatSchema,
  PerfTypeSchema,
  PlayerGameChatSchema,
  PuzzleAndGameSchema,
  PuzzleBatchSelectSchema,
  PuzzleBatchSolveResponseSchema,
  PuzzleDashboardSchema,
  PuzzleRaceResultsSchema,
  PuzzleRacerSchema,
  PuzzleReplaySchema,
  PuzzleStormDashboardSchema,
  RatingHistorySchema,
  SimulSchema,
  SpectatorGameChatSchema,
  SpeedSchema,
  StudyImportPgnChaptersSchema,
  SwissStatusSchema,
  SwissTournamentSchema,
  TeamPaginatorJsonSchema,
  TeamRequestWithUserSchema,
  TeamSchema,
  TitleSchema,
  Top10sSchema,
  TvGameSchema,
  UciVariantSchema,
  UserActivitySchema,
  UserExtendedSchema,
  UserNoteSchema,
  UserPreferencesSchema,
  UserSchema,
  VariantKeySchema,
  VariantSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiUsersStatus: t.procedure
    .input(
      v.object({
        ids: v.string(),
        withSignal: v.optional(v.boolean()),
        withGameIds: v.optional(v.boolean()),
        withGameMetas: v.optional(v.boolean()),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.string(),
          name: v.string(),
          flair: v.optional(FlairSchema),
          title: v.optional(TitleSchema),
          online: v.optional(v.boolean()),
          playing: v.optional(v.boolean()),
          streaming: v.optional(v.boolean()),
          patron: v.optional(PatronSchema),
          patronColor: v.optional(PatronColorSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayer: t.procedure.output(Top10sSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPlayerTopNbPerfType: t.procedure
    .input(
      v.object({
        nb: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.metadata({ examples: [100] }),
        ),
        perfType: v.pipe(
          v.picklist([
            'ultraBullet',
            'bullet',
            'blitz',
            'rapid',
            'classical',
            'chess960',
            'crazyhouse',
            'antichess',
            'atomic',
            'horde',
            'kingOfTheHill',
            'racingKings',
            'threeCheck',
          ]),
          v.metadata({ examples: ['bullet'] }),
        ),
      }),
    )
    .output(LeaderboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        trophies: v.optional(v.boolean(), false),
        profile: v.optional(v.boolean(), true),
        rank: v.optional(v.boolean(), false),
        fideId: v.optional(v.boolean(), false),
      }),
    )
    .output(UserExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameRatingHistory: t.procedure
    .input(v.object({ username: v.string() }))
    .output(RatingHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernamePerfPerf: t.procedure
    .input(v.object({ username: v.string(), perf: PerfTypeSchema }))
    .output(PerfStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameActivity: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.array(UserActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDaily: t.procedure.output(PuzzleAndGameSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPuzzleId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleNext: t.procedure
    .input(
      v.partial(
        v.object({
          angle: v.string(),
          difficulty: v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest']),
          color: v.picklist(['white', 'black']),
        }),
      ),
    )
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleBatchAngle: t.procedure
    .input(
      v.object({
        angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })),
        difficulty: v.optional(v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest'])),
        nb: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 15),
          v.metadata({ examples: [10] }),
        ),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    )
    .output(PuzzleBatchSelectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPuzzleBatchAngle: t.procedure
    .input(
      v.object({
        angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })),
        nb: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50)), 0),
          v.metadata({ examples: [1] }),
        ),
        solutions: v.optional(
          v.array(v.partial(v.object({ id: v.string(), win: v.boolean(), rated: v.boolean() }))),
        ),
      }),
    )
    .output(PuzzleBatchSolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleActivity: t.procedure
    .input(
      v.partial(
        v.object({
          max: v.pipe(v.number(), v.integer(), v.minValue(1)),
          before: v.pipe(v.number(), v.integer(), v.minValue(1356998400070)),
          since: v.pipe(v.number(), v.integer(), v.minValue(1356998400070)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleReplayDaysTheme: t.procedure
    .input(v.object({ days: v.pipe(v.number(), v.integer()), theme: v.string() }))
    .output(PuzzleReplaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDashboardDays: t.procedure
    .input(v.object({ days: v.pipe(v.number(), v.integer(), v.minValue(1)) }))
    .output(PuzzleDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStormDashboardUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        days: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365)), 30),
      }),
    )
    .output(PuzzleStormDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRacer: t.procedure.output(PuzzleRacerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRacerId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PuzzleRaceResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      v.object({ profile: v.optional(v.boolean(), true), rank: v.optional(v.boolean(), false) }),
    )
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccount: t.procedure.output(UserExtendedSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountEmail: t.procedure.output(v.partial(v.object({ email: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountPreferences: t.procedure
    .output(v.partial(v.object({ prefs: UserPreferencesSchema, language: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountKid: t.procedure.output(v.partial(v.object({ kid: v.boolean() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountKid: t.procedure
    .input(v.object({ v: v.boolean() }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGameGameIdChat: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(SpectatorGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameCurrentGame: t.procedure
    .input(
      v.object({
        username: v.string(),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), true),
        evals: v.optional(v.boolean(), true),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), true),
        division: v.optional(v.boolean(), false),
        literate: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        since: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1356998400070))),
        until: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1356998400070))),
        max: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        vs: v.optional(v.string()),
        rated: v.optional(v.boolean()),
        perfType: v.optional(PerfTypeSchema),
        color: v.optional(v.picklist(['white', 'black'])),
        analysed: v.optional(v.boolean()),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
        ongoing: v.optional(v.boolean(), false),
        finished: v.optional(v.boolean(), true),
        literate: v.optional(v.boolean(), false),
        lastFen: v.optional(v.boolean(), false),
        withBookmarked: v.optional(v.boolean(), false),
        sort: v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGamesExportIds: t.procedure
    .input(
      v.object({
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
        literate: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesByUsers: t.procedure
    .input(v.object({ withCurrentGames: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamId: t.procedure
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.description(
            'Arbitrary stream ID that you can later use to add game IDs to the stream.',
          ),
          v.metadata({ examples: ['myAppName-someRandomId'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamIdAdd: t.procedure
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.description(
            'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
          ),
          v.metadata({ examples: ['myAppName-someRandomId'] }),
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPlaying: t.procedure
    .input(
      v.object({
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 9),
      }),
    )
    .output(
      v.object({
        nbMyTurn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of games where it is my turn to play'),
        ),
        nowPlaying: v.pipe(
          v.array(
            v.object({
              fullId: v.string(),
              gameId: v.string(),
              fen: v.string(),
              color: GameColorSchema,
              lastMove: v.string(),
              source: GameSourceSchema,
              status: v.optional(GameStatusSchema),
              variant: VariantSchema,
              speed: SpeedSchema,
              perf: PerfTypeSchema,
              rated: v.boolean(),
              rating: v.pipe(v.number(), v.integer()),
              hasMoved: v.boolean(),
              opponent: v.union([
                v.strictObject({
                  id: v.string(),
                  username: v.string(),
                  rating: v.optional(v.pipe(v.number(), v.integer())),
                  ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
                }),
                v.strictObject({ id: v.null(), username: v.string() }),
                v.strictObject({
                  id: v.null(),
                  username: v.string(),
                  ai: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('AI level, from 1 to 8.'),
                  ),
                }),
              ]),
              isMyTurn: v.boolean(),
              secondsLeft: v.pipe(v.number(), v.integer()),
              tournamentId: v.optional(v.string()),
              swissId: v.optional(v.string()),
              winner: v.optional(GameColorSchema),
              ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
            }),
          ),
          v.description("Games I'm currently playing"),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamGameId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['LuGQwhBb'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The game ID')),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('The game URL')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesExportImports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGamesExportBookmarks: t.procedure
    .input(
      v.object({
        since: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1356998400070))),
        until: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1356998400070))),
        max: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
        literate: v.optional(v.boolean(), false),
        lastFen: v.optional(v.boolean(), false),
        sort: v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc'),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVersion: t.procedure
    .output(
      v.object({
        server: v.object({
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the deployed server was built'),
          ),
          commit: v.pipe(v.string(), v.description('Git commit hash of the deployed lila version')),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvChannels: t.procedure
    .output(
      v.object({
        bot: TvGameSchema,
        blitz: TvGameSchema,
        racingKings: TvGameSchema,
        ultraBullet: TvGameSchema,
        bullet: TvGameSchema,
        classical: TvGameSchema,
        threeCheck: TvGameSchema,
        antichess: TvGameSchema,
        computer: TvGameSchema,
        horde: TvGameSchema,
        rapid: TvGameSchema,
        atomic: TvGameSchema,
        crazyhouse: TvGameSchema,
        chess960: TvGameSchema,
        kingOfTheHill: TvGameSchema,
        best: TvGameSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvFeed: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannelFeed: t.procedure.input(v.object({ channel: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannel: t.procedure
    .input(
      v.object({
        channel: v.string(),
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournament: t.procedure.output(ArenaTournamentsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTournament: t.procedure.output(ArenaTournamentFullSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTournamentId: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 1),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ArenaTournamentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdJoin: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdWithdraw: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdTerminate: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentTeamBattleId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.codePoints(8)) }))
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdGames: t.procedure
    .input(
      v.object({
        id: v.string(),
        player: v.optional(v.string()),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdResults: t.procedure
    .input(
      v.object({
        id: v.string(),
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        sheet: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdTeams: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        id: v.string(),
        teams: v.array(
          v.object({
            rank: v.pipe(v.number(), v.integer()),
            id: v.string(),
            score: v.pipe(v.number(), v.integer()),
            players: v.array(
              v.object({
                user: LightUserSchema,
                score: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentCreated: t.procedure
    .input(
      v.object({
        username: v.string(),
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        status: v.optional(v.union([v.literal(10), v.literal(20), v.literal(30)])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentPlayed: t.procedure
    .input(
      v.object({
        username: v.string(),
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        performance: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissNewTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SwissTournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdEdit: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdScheduleNextRound: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdJoin: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdWithdraw: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdTerminate: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['W5FrxusN'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdGames: t.procedure
    .input(
      v.object({
        id: v.string(),
        player: v.optional(v.string()),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdResults: t.procedure
    .input(
      v.object({ id: v.string(), nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdSwiss: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        max: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 100),
        status: v.optional(SwissStatusSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdChapterIdPgn: t.procedure
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
        variations: v.optional(v.boolean(), true),
        orientation: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdPgn: t.procedure
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
        variations: v.optional(v.boolean(), true),
        orientation: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiStudyStudyIdPgn: t.procedure
    .input(v.object({ studyId: v.pipe(v.string(), v.codePoints(8)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudy: t.procedure.output(v.partial(v.object({ id: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStudyStudyIdImportPgn: t.procedure
    .input(v.object({ studyId: v.string() }))
    .output(StudyImportPgnChaptersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdTags: t.procedure
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdMoves: t.procedure
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsernameExportPgn: t.procedure
    .input(
      v.object({
        username: v.string(),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
        variations: v.optional(v.boolean(), true),
        orientation: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsername: t.procedure
    .input(v.object({ username: v.string(), topics: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStudyStudyIdChapterId: t.procedure
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcast: t.procedure
    .input(
      v.object({
        nb: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        html: v.optional(v.boolean()),
        live: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastTop: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 1),
        html: v.optional(v.boolean()),
      }),
    )
    .output(BroadcastTopSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastByUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        html: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        currentPage: v.pipe(v.number(), v.integer()),
        maxPerPage: v.pipe(v.number(), v.integer()),
        currentPageResults: v.array(BroadcastByUserSchema),
        nbResults: v.pipe(v.number(), v.integer()),
        previousPage: v.nullable(v.pipe(v.number(), v.integer())),
        nextPage: v.nullable(v.pipe(v.number(), v.integer())),
        nbPages: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastSearch: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 1),
        q: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        currentPage: v.pipe(v.number(), v.integer()),
        maxPerPage: v.pipe(v.number(), v.integer()),
        currentPageResults: v.array(BroadcastWithLastRoundSchema),
        previousPage: v.nullable(v.pipe(v.number(), v.integer())),
        nextPage: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentId: t.procedure
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastWithRoundsAndFullGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId: t.procedure
    .input(
      v.object({
        broadcastTournamentSlug: v.string(),
        broadcastRoundSlug: v.string(),
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
      }),
    )
    .output(BroadcastRoundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdReset: t.procedure
    .input(v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdPush: t.procedure
    .input(v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastPgnPushSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastTourBroadcastTourIdPgn: t.procedure
    .input(
      v.object({
        broadcastTourId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastGroupBroadcastGroupIdPgn: t.procedure
    .input(
      v.object({
        broadcastGroupId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentIdPgn: t.procedure
    .input(
      v.object({
        broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(v.boolean(), true),
        comments: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastMyRounds: t.procedure
    .input(
      v.partial(
        v.object({
          nb: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerId: t.procedure
    .input(v.object({ playerId: v.pipe(v.number(), v.integer()) }))
    .output(FIDEPlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerIdRatings: t.procedure
    .input(v.object({ playerId: v.pipe(v.number(), v.integer()) }))
    .output(FIDEPlayerRatingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayer: t.procedure
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['Erigaisi Arjun'] })) }))
    .output(v.array(FIDEPlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSimul: t.procedure
    .output(
      v.partial(
        v.object({
          pending: v.array(SimulSchema),
          created: v.array(SimulSchema),
          started: v.array(SimulSchema),
          finished: v.array(SimulSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamAll: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamOfUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamSearch: t.procedure
    .input(
      v.object({
        text: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coders'] }))),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdUsers: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        full: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdArena: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        max: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 100),
        status: v.optional(ArenaStatusNameSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdRequests: t.procedure
    .input(v.object({ teamId: v.string(), declined: v.optional(v.boolean(), false) }))
    .output(v.array(TeamRequestWithUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdAccept: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdDecline: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdKickUserId: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamerLive: t.procedure
    .output(
      v.array(
        v.intersect([
          LightUserSchema,
          v.partial(
            v.object({
              stream: v.partial(
                v.object({
                  service: v.picklist(['twitch', 'youtube']),
                  status: v.pipe(v.string(), v.description('The stream title')),
                  lang: v.string(),
                }),
              ),
              streamer: v.partial(
                v.object({
                  name: v.string(),
                  headline: v.string(),
                  description: v.string(),
                  twitch: v.pipe(v.string(), v.url()),
                  youtube: v.pipe(v.string(), v.url()),
                  image: v.pipe(v.string(), v.url()),
                }),
              ),
            }),
          ),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrosstableUser1User2: t.procedure
    .input(v.object({ user1: v.string(), user2: v.string(), matchup: v.optional(v.boolean()) }))
    .output(CrosstableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayerAutocomplete: t.procedure
    .input(
      v.object({
        term: v.pipe(v.string(), v.minCodePoints(4)),
        exists: v.optional(v.boolean(), false),
        object: v.optional(v.boolean(), false),
        names: v.optional(v.boolean(), false),
        friend: v.optional(v.boolean()),
        team: v.optional(v.string()),
        tour: v.optional(v.string()),
        swiss: v.optional(v.string()),
        teacher: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.union([
        v.array(v.string()),
        v.partial(v.object({ result: v.array(LightUserOnlineSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameNote: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(v.array(UserNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameNote: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRelFollowUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnfollowUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelBlockUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnblockUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamEvent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBoardSeek: t.procedure
    .output(
      v.pipe(
        v.object({ id: v.string() }),
        v.description('Only happens when doing a correspondence seek.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameStreamGameId: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdMoveMove: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
        offeringDraw: v.optional(v.boolean()),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameGameIdChat: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdChat: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdAbort: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdResign: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdDrawAccept: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(v.union([v.boolean(), v.literal('yes')]), v.metadata({ examples: ['yes'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdTakebackAccept: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(v.union([v.boolean(), v.literal('yes')]), v.metadata({ examples: ['yes'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimVictory: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimDraw: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdBerserk: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotOnline: t.procedure
    .input(
      v.object({
        nb: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)), 100),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotAccountUpgrade: t.procedure.output(OkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBotGameStreamGameId: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdMoveMove: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
        offeringDraw: v.optional(v.boolean()),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotGameGameIdChat: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdChat: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdAbort: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdResign: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdDrawAccept: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(v.union([v.boolean(), v.literal('yes')]), v.metadata({ examples: ['yes'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdTakebackAccept: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(v.union([v.boolean(), v.literal('yes')]), v.metadata({ examples: ['yes'] })),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimVictory: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimDraw: t.procedure
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallenge: t.procedure
    .output(
      v.partial(
        v.object({
          in: v.pipe(
            v.array(ChallengeJsonSchema),
            v.description('Incoming challenges i.e. targeted at you'),
          ),
          out: v.pipe(
            v.array(ChallengeJsonSchema),
            v.description('Outgoing challenges i.e. created by you'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['LeelaChess'] })) }))
    .output(ChallengeJsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallengeChallengeIdShow: t.procedure
    .input(v.object({ challengeId: v.string() }))
    .output(ChallengeJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdAccept: t.procedure
    .input(
      v.object({
        challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdDecline: t.procedure
    .input(v.object({ challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdCancel: t.procedure
    .input(
      v.object({
        challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        opponentToken: v.optional(v.string()),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeAi: t.procedure
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.codePoints(8)),
          variant: VariantSchema,
          speed: SpeedSchema,
          perf: PerfTypeSchema,
          rated: v.boolean(),
          fen: v.string(),
          turns: v.pipe(v.number(), v.integer()),
          source: GameSourceSchema,
          status: GameStatusSchema,
          createdAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          player: GameColorSchema,
          fullId: v.pipe(v.string(), v.codePoints(12)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeOpen: t.procedure.output(ChallengeOpenJsonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiChallengeGameIdStartClocks: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.description('ID of the game')),
        token1: v.string(),
        token2: v.optional(v.string()),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairing: t.procedure
    .output(v.object({ bulks: v.array(BulkPairingSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkPairing: t.procedure.output(BulkPairingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBulkPairingIdStartClocks: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(BulkPairingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBulkPairingId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingIdGames: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), false),
        evals: v.optional(v.boolean(), false),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), false),
        division: v.optional(v.boolean(), false),
        literate: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoundGameIdAddTimeSeconds: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.description('ID of the game')),
        seconds: v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(60)),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTokenAdminChallenge: t.procedure.output(v.record(v.string(), v.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudEval: t.procedure
    .input(
      v.object({
        fen: v.string(),
        multiPv: v.optional(v.pipe(v.number(), v.integer()), 1),
        variant: v.optional(VariantKeySchema),
      }),
    )
    .output(CloudEvalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngine: t.procedure.output(v.array(ExternalEngineSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiExternalEngine: t.procedure
    .input(ExternalEngineRegistrationSchema)
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngineId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ExternalEngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiExternalEngineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(200)),
          v.description('Display name of the engine.'),
          v.metadata({ examples: ['Stockfish 15'] }),
        ),
        maxThreads: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)),
          v.description('Maximum number of available threads.'),
          v.metadata({ examples: [8] }),
        ),
        maxHash: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)),
          v.description('Maximum available hash table size, in MiB.'),
          v.metadata({ examples: [2048] }),
        ),
        variants: v.optional(
          v.pipe(
            v.array(UciVariantSchema),
            v.description('Optional list of supported chess variants.'),
          ),
        ),
        providerSecret: v.pipe(
          v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(1024)),
          v.description(
            'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
          ),
          v.metadata({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
        ),
        providerData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
            ),
          ),
        ),
      }),
    )
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalEngineId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineIdAnalyse: t.procedure
    .input(
      v.object({
        id: v.string(),
        clientSecret: v.pipe(v.string(), v.metadata({ examples: ['ees_mdF2hK0hlKGSPeC6'] })),
        work: ExternalEngineWorkSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWork: t.procedure
    .input(
      v.object({
        providerSecret: v.pipe(
          v.string(),
          v.metadata({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
        ),
      }),
    )
    .output(
      v.object({ id: v.string(), work: ExternalEngineWorkSchema, engine: ExternalEngineSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWorkId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['aingoohiJee2sius'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiToken: t.procedure
    .output(
      v.object({
        token_type: v.string(),
        access_token: v.string(),
        expires_in: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTokenTest: t.procedure
    .output(
      v.record(
        v.string(),
        v.union([
          v.partial(
            v.object({
              userId: v.string(),
              scopes: v.pipe(
                v.string(),
                v.description(
                  'Comma-separated list of scopes. Empty string if the token has no scopes.',
                ),
              ),
              expires: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Unix-timestamp in milliseconds or null if the token never expires.'),
              ),
            }),
          ),
          v.null(),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
