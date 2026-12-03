import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ids: z.string(),
        withSignal: z.boolean().exactOptional(),
        withGameIds: z.boolean().exactOptional(),
        withGameMetas: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          flair: FlairSchema.exactOptional(),
          title: TitleSchema.exactOptional(),
          online: z.boolean().exactOptional(),
          playing: z.boolean().exactOptional(),
          streaming: z.boolean().exactOptional(),
          patron: PatronSchema.exactOptional(),
          patronColor: PatronColorSchema.exactOptional(),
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
      z.object({
        nb: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [100] }),
        perfType: z
          .enum([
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
          ])
          .meta({ examples: ['bullet'] }),
      }),
    )
    .output(LeaderboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        trophies: z.boolean().default(false).exactOptional(),
        profile: z.boolean().default(true).exactOptional(),
        rank: z.boolean().default(false).exactOptional(),
        fideId: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(UserExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameRatingHistory: t.procedure
    .input(z.object({ username: z.string() }))
    .output(RatingHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernamePerfPerf: t.procedure
    .input(z.object({ username: z.string(), perf: PerfTypeSchema }))
    .output(PerfStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameActivity: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.array(UserActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDaily: t.procedure.output(PuzzleAndGameSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPuzzleId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleNext: t.procedure
    .input(
      z.object({
        angle: z.string().exactOptional(),
        difficulty: z.enum(['easiest', 'easier', 'normal', 'harder', 'hardest']).exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
      }),
    )
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleBatchAngle: t.procedure
    .input(
      z.object({
        angle: z.string().meta({ examples: ['mix'] }),
        difficulty: z.enum(['easiest', 'easier', 'normal', 'harder', 'hardest']).exactOptional(),
        nb: z
          .int()
          .min(1)
          .max(50)
          .default(15)
          .meta({ examples: [10] })
          .exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
      }),
    )
    .output(PuzzleBatchSelectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPuzzleBatchAngle: t.procedure
    .input(
      z.object({
        angle: z.string().meta({ examples: ['mix'] }),
        nb: z
          .int()
          .min(0)
          .max(50)
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        solutions: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              win: z.boolean().exactOptional(),
              rated: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(PuzzleBatchSolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleActivity: t.procedure
    .input(
      z.object({
        max: z.int().min(1).exactOptional(),
        before: z.int().min(1356998400070).exactOptional(),
        since: z.int().min(1356998400070).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleReplayDaysTheme: t.procedure
    .input(z.object({ days: z.int(), theme: z.string() }))
    .output(PuzzleReplaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDashboardDays: t.procedure
    .input(z.object({ days: z.int().min(1) }))
    .output(PuzzleDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStormDashboardUsername: t.procedure
    .input(
      z.object({ username: z.string(), days: z.int().min(0).max(365).default(30).exactOptional() }),
    )
    .output(PuzzleStormDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRacer: t.procedure.output(PuzzleRacerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRacerId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PuzzleRaceResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      z.object({
        profile: z.boolean().default(true).exactOptional(),
        rank: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccount: t.procedure.output(UserExtendedSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountEmail: t.procedure
    .output(z.object({ email: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPreferences: t.procedure
    .output(
      z.object({
        prefs: UserPreferencesSchema.exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountKid: t.procedure.output(z.object({ kid: z.boolean().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountKid: t.procedure
    .input(z.object({ v: z.boolean() }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGameGameIdChat: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(SpectatorGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameCurrentGame: t.procedure
    .input(
      z.object({
        username: z.string(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(true).exactOptional(),
        evals: z.boolean().default(true).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(true).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesUserUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        since: z.int().min(1356998400070).exactOptional(),
        until: z.int().min(1356998400070).exactOptional(),
        max: z.int().min(1).exactOptional(),
        vs: z.string().exactOptional(),
        rated: z.boolean().exactOptional(),
        perfType: PerfTypeSchema.exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
        analysed: z.boolean().exactOptional(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
        ongoing: z.boolean().default(false).exactOptional(),
        finished: z.boolean().default(true).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
        lastFen: z.boolean().default(false).exactOptional(),
        withBookmarked: z.boolean().default(false).exactOptional(),
        sort: z.enum(['dateAsc', 'dateDesc']).default('dateDesc').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGamesExportIds: t.procedure
    .input(
      z.object({
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([GamePgnSchema, GameJsonSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesByUsers: t.procedure
    .input(z.object({ withCurrentGames: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamId: t.procedure
    .input(
      z.object({
        streamId: z
          .string()
          .meta({
            description:
              'Arbitrary stream ID that you can later use to add game IDs to the stream.',
            examples: ['myAppName-someRandomId'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamIdAdd: t.procedure
    .input(
      z.object({
        streamId: z
          .string()
          .meta({
            description:
              'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
            examples: ['myAppName-someRandomId'],
          }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPlaying: t.procedure
    .input(z.object({ nb: z.int().min(1).max(50).default(9).exactOptional() }))
    .output(
      z.object({
        nbMyTurn: z.int().meta({ description: 'Number of games where it is my turn to play' }),
        nowPlaying: z
          .array(
            z.object({
              fullId: z.string(),
              gameId: z.string(),
              fen: z.string(),
              color: GameColorSchema,
              lastMove: z.string(),
              source: GameSourceSchema,
              status: GameStatusSchema.exactOptional(),
              variant: VariantSchema,
              speed: SpeedSchema,
              perf: PerfTypeSchema,
              rated: z.boolean(),
              rating: z.int(),
              hasMoved: z.boolean(),
              opponent: z.xor([
                z.strictObject({
                  id: z.string(),
                  username: z.string(),
                  rating: z.int().exactOptional(),
                  ratingDiff: z.int().exactOptional(),
                }),
                z.strictObject({ id: z.null(), username: z.string() }),
                z.strictObject({
                  id: z.null(),
                  username: z.string(),
                  ai: z.int().meta({ description: 'AI level, from 1 to 8.' }),
                }),
              ]),
              isMyTurn: z.boolean(),
              secondsLeft: z.int(),
              tournamentId: z.string().exactOptional(),
              swissId: z.string().exactOptional(),
              winner: GameColorSchema.exactOptional(),
              ratingDiff: z.int().exactOptional(),
            }),
          )
          .meta({ description: "Games I'm currently playing" }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamGameId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['LuGQwhBb'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .output(
      z.object({
        id: z.string().meta({ description: 'The game ID' }).exactOptional(),
        url: z.url().meta({ description: 'The game URL' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesExportImports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGamesExportBookmarks: t.procedure
    .input(
      z.object({
        since: z.int().min(1356998400070).exactOptional(),
        until: z.int().min(1356998400070).exactOptional(),
        max: z.int().min(1).exactOptional(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
        lastFen: z.boolean().default(false).exactOptional(),
        sort: z.enum(['dateAsc', 'dateDesc']).default('dateDesc').exactOptional(),
      }),
    )
    .output(z.xor([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVersion: t.procedure
    .output(
      z.object({
        server: z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the deployed server was built' }),
          commit: z.string().meta({ description: 'Git commit hash of the deployed lila version' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvChannels: t.procedure
    .output(
      z.object({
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
  getApiTvChannelFeed: t.procedure.input(z.object({ channel: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannel: t.procedure
    .input(
      z.object({
        channel: z.string(),
        nb: z.int().min(1).max(30).default(10).exactOptional(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z.string(),
        page: z
          .int()
          .min(1)
          .max(200)
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ArenaTournamentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdJoin: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdWithdraw: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdTerminate: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentTeamBattleId: t.procedure
    .input(z.object({ id: z.string().length(8) }))
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdGames: t.procedure
    .input(
      z.object({
        id: z.string(),
        player: z.string().exactOptional(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdResults: t.procedure
    .input(
      z.object({
        id: z.string(),
        nb: z.int().min(1).exactOptional(),
        sheet: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdTeams: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z.string(),
        teams: z.array(
          z.object({
            rank: z.int(),
            id: z.string(),
            score: z.int(),
            players: z.array(z.object({ user: LightUserSchema, score: z.int().exactOptional() })),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentCreated: t.procedure
    .input(
      z.object({
        username: z.string(),
        nb: z.int().min(1).exactOptional(),
        status: z.union([z.literal(10), z.literal(20), z.literal(30)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentPlayed: t.procedure
    .input(
      z.object({
        username: z.string(),
        nb: z.int().min(1).exactOptional(),
        performance: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissNewTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SwissTournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdEdit: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdScheduleNextRound: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdJoin: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdWithdraw: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdTerminate: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['W5FrxusN'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdGames: t.procedure
    .input(
      z.object({
        id: z.string(),
        player: z.string().exactOptional(),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdResults: t.procedure
    .input(z.object({ id: z.string(), nb: z.int().min(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdSwiss: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        max: z.int().min(1).default(100).exactOptional(),
        status: SwissStatusSchema.exactOptional(),
        createdBy: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdChapterIdPgn: t.procedure
    .input(
      z.object({
        studyId: z.string().length(8),
        chapterId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
        variations: z.boolean().default(true).exactOptional(),
        orientation: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdPgn: t.procedure
    .input(
      z.object({
        studyId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
        variations: z.boolean().default(true).exactOptional(),
        orientation: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiStudyStudyIdPgn: t.procedure
    .input(z.object({ studyId: z.string().length(8) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudy: t.procedure.output(z.object({ id: z.string().exactOptional() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStudyStudyIdImportPgn: t.procedure
    .input(z.object({ studyId: z.string() }))
    .output(StudyImportPgnChaptersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdTags: t.procedure
    .input(z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdMoves: t.procedure
    .input(z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsernameExportPgn: t.procedure
    .input(
      z.object({
        username: z.string(),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
        variations: z.boolean().default(true).exactOptional(),
        orientation: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsername: t.procedure
    .input(z.object({ username: z.string(), topics: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStudyStudyIdChapterId: t.procedure
    .input(z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcast: t.procedure
    .input(
      z.object({
        nb: z.int().min(1).max(100).default(20).exactOptional(),
        html: z.boolean().exactOptional(),
        live: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastTop: t.procedure
    .input(
      z.object({
        page: z.int().min(1).max(20).default(1).exactOptional(),
        html: z.boolean().exactOptional(),
      }),
    )
    .output(BroadcastTopSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastByUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        html: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        currentPage: z.int(),
        maxPerPage: z.int(),
        currentPageResults: z.array(BroadcastByUserSchema),
        nbResults: z.int(),
        previousPage: z.int().nullable(),
        nextPage: z.int().nullable(),
        nbPages: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastSearch: t.procedure
    .input(
      z.object({
        page: z.int().min(1).max(20).default(1).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        currentPage: z.int(),
        maxPerPage: z.int(),
        currentPageResults: z.array(BroadcastWithLastRoundSchema),
        previousPage: z.int().nullable(),
        nextPage: z.int().nullable(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentId: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8) }))
    .output(BroadcastWithRoundsAndFullGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId: t.procedure
    .input(
      z.object({
        broadcastTournamentSlug: z.string(),
        broadcastRoundSlug: z.string(),
        broadcastRoundId: z.string().length(8),
      }),
    )
    .output(BroadcastRoundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdReset: t.procedure
    .input(z.object({ broadcastRoundId: z.string().length(8) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdPush: t.procedure
    .input(z.object({ broadcastRoundId: z.string().length(8) }))
    .output(BroadcastPgnPushSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      z.object({
        broadcastRoundId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastTourBroadcastTourIdPgn: t.procedure
    .input(
      z.object({
        broadcastTourId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastGroupBroadcastGroupIdPgn: t.procedure
    .input(
      z.object({
        broadcastGroupId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      z.object({
        broadcastRoundId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentIdPgn: t.procedure
    .input(
      z.object({
        broadcastTournamentId: z.string().length(8),
        clocks: z.boolean().default(true).exactOptional(),
        comments: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastMyRounds: t.procedure
    .input(
      z.object({
        nb: z
          .int()
          .min(1)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerId: t.procedure
    .input(z.object({ playerId: z.int() }))
    .output(FIDEPlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerIdRatings: t.procedure
    .input(z.object({ playerId: z.int() }))
    .output(FIDEPlayerRatingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayer: t.procedure
    .input(z.object({ q: z.string().meta({ examples: ['Erigaisi Arjun'] }) }))
    .output(z.array(FIDEPlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSimul: t.procedure
    .output(
      z.object({
        pending: z.array(SimulSchema).exactOptional(),
        created: z.array(SimulSchema).exactOptional(),
        started: z.array(SimulSchema).exactOptional(),
        finished: z.array(SimulSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamAll: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamOfUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamSearch: t.procedure
    .input(
      z.object({
        text: z
          .string()
          .meta({ examples: ['coders'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdUsers: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        full: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdArena: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        max: z.int().min(1).default(100).exactOptional(),
        status: ArenaStatusNameSchema.exactOptional(),
        createdBy: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdRequests: t.procedure
    .input(z.object({ teamId: z.string(), declined: z.boolean().default(false).exactOptional() }))
    .output(z.array(TeamRequestWithUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdAccept: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdDecline: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdKickUserId: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamerLive: t.procedure
    .output(
      z.array(
        z.intersection(
          LightUserSchema,
          z.object({
            stream: z
              .object({
                service: z.enum(['twitch', 'youtube']).exactOptional(),
                status: z.string().meta({ description: 'The stream title' }).exactOptional(),
                lang: z.string().exactOptional(),
              })
              .exactOptional(),
            streamer: z
              .object({
                name: z.string().exactOptional(),
                headline: z.string().exactOptional(),
                description: z.string().exactOptional(),
                twitch: z.url().exactOptional(),
                youtube: z.url().exactOptional(),
                image: z.url().exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrosstableUser1User2: t.procedure
    .input(z.object({ user1: z.string(), user2: z.string(), matchup: z.boolean().exactOptional() }))
    .output(CrosstableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayerAutocomplete: t.procedure
    .input(
      z.object({
        term: z.string().min(4),
        exists: z.boolean().default(false).exactOptional(),
        object: z.boolean().default(false).exactOptional(),
        names: z.boolean().default(false).exactOptional(),
        friend: z.boolean().exactOptional(),
        team: z.string().exactOptional(),
        tour: z.string().exactOptional(),
        swiss: z.string().exactOptional(),
        teacher: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.array(z.string()),
        z.object({ result: z.array(LightUserOnlineSchema).exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameNote: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(z.array(UserNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameNote: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRelFollowUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnfollowUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelBlockUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnblockUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['thibault'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamEvent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBoardSeek: t.procedure
    .output(
      z
        .object({ id: z.string() })
        .meta({ description: 'Only happens when doing a correspondence seek.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameStreamGameId: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdMoveMove: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
        offeringDraw: z.boolean().exactOptional(),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameGameIdChat: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdChat: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdAbort: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdResign: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdDrawAccept: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.boolean(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdTakebackAccept: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.boolean(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimVictory: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimDraw: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdBerserk: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotOnline: t.procedure
    .input(
      z.object({
        nb: z
          .int()
          .min(1)
          .max(512)
          .default(100)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotAccountUpgrade: t.procedure.output(OkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBotGameStreamGameId: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdMoveMove: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
        offeringDraw: z.boolean().exactOptional(),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotGameGameIdChat: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdChat: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdAbort: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdResign: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdDrawAccept: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.boolean(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdTakebackAccept: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.boolean(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimVictory: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimDraw: t.procedure
    .input(z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallenge: t.procedure
    .output(
      z.object({
        in: z
          .array(ChallengeJsonSchema)
          .meta({ description: 'Incoming challenges i.e. targeted at you' })
          .exactOptional(),
        out: z
          .array(ChallengeJsonSchema)
          .meta({ description: 'Outgoing challenges i.e. created by you' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['LeelaChess'] }) }))
    .output(ChallengeJsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallengeChallengeIdShow: t.procedure
    .input(z.object({ challengeId: z.string() }))
    .output(ChallengeJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdAccept: t.procedure
    .input(
      z.object({
        challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        color: z.enum(['white', 'black']).exactOptional(),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdDecline: t.procedure
    .input(z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdCancel: t.procedure
    .input(
      z.object({
        challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        opponentToken: z.string().exactOptional(),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeAi: t.procedure
    .output(
      z.object({
        id: z.string().length(8).exactOptional(),
        variant: VariantSchema.exactOptional(),
        speed: SpeedSchema.exactOptional(),
        perf: PerfTypeSchema.exactOptional(),
        rated: z.boolean().exactOptional(),
        fen: z.string().exactOptional(),
        turns: z.int().exactOptional(),
        source: GameSourceSchema.exactOptional(),
        status: GameStatusSchema.exactOptional(),
        createdAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        player: GameColorSchema.exactOptional(),
        fullId: z.string().length(12).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeOpen: t.procedure.output(ChallengeOpenJsonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiChallengeGameIdStartClocks: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ description: 'ID of the game' }),
        token1: z.string(),
        token2: z.string().exactOptional(),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairing: t.procedure
    .output(z.object({ bulks: z.array(BulkPairingSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkPairing: t.procedure.output(BulkPairingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBulkPairingIdStartClocks: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    )
    .output(BulkPairingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBulkPairingId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingIdGames: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(false).exactOptional(),
        evals: z.boolean().default(false).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(false).exactOptional(),
        division: z.boolean().default(false).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoundGameIdAddTimeSeconds: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ description: 'ID of the game' }),
        seconds: z.int().min(5).max(60),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTokenAdminChallenge: t.procedure.output(z.record(z.string(), z.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudEval: t.procedure
    .input(
      z.object({
        fen: z.string(),
        multiPv: z.int().default(1).exactOptional(),
        variant: VariantKeySchema.exactOptional(),
      }),
    )
    .output(CloudEvalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngine: t.procedure.output(z.array(ExternalEngineSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiExternalEngine: t.procedure
    .input(ExternalEngineRegistrationSchema)
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngineId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ExternalEngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiExternalEngineId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .min(3)
          .max(200)
          .meta({ description: 'Display name of the engine.', examples: ['Stockfish 15'] }),
        maxThreads: z
          .int()
          .min(1)
          .max(65536)
          .meta({ description: 'Maximum number of available threads.', examples: [8] }),
        maxHash: z
          .int()
          .min(1)
          .max(1048576)
          .meta({ description: 'Maximum available hash table size, in MiB.', examples: [2048] }),
        variants: z
          .array(UciVariantSchema)
          .meta({ description: 'Optional list of supported chess variants.' })
          .exactOptional(),
        providerSecret: z
          .string()
          .min(16)
          .max(1024)
          .meta({
            description:
              'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
            examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'],
          }),
        providerData: z
          .string()
          .meta({
            description:
              'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalEngineId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineIdAnalyse: t.procedure
    .input(
      z.object({
        id: z.string(),
        clientSecret: z.string().meta({ examples: ['ees_mdF2hK0hlKGSPeC6'] }),
        work: ExternalEngineWorkSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWork: t.procedure
    .input(
      z.object({
        providerSecret: z.string().meta({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
      }),
    )
    .output(
      z.object({ id: z.string(), work: ExternalEngineWorkSchema, engine: ExternalEngineSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWorkId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['aingoohiJee2sius'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiToken: t.procedure
    .output(z.object({ token_type: z.string(), access_token: z.string(), expires_in: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTokenTest: t.procedure
    .output(
      z.record(
        z.string(),
        z.xor([
          z.object({
            userId: z.string().exactOptional(),
            scopes: z
              .string()
              .meta({
                description:
                  'Comma-separated list of scopes. Empty string if the token has no scopes.',
              })
              .exactOptional(),
            expires: z
              .int()
              .nullable()
              .meta({
                description: 'Unix-timestamp in milliseconds or null if the token never expires.',
              })
              .exactOptional(),
          }),
          z.null(),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
