import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          withSignal: Schema.optionalKey(Schema.Boolean),
          withGameIds: Schema.optionalKey(Schema.Boolean),
          withGameMetas: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            flair: Schema.optionalKey(FlairSchema),
            title: Schema.optionalKey(TitleSchema),
            online: Schema.optionalKey(Schema.Boolean),
            playing: Schema.optionalKey(Schema.Boolean),
            streaming: Schema.optionalKey(Schema.Boolean),
            patron: Schema.optionalKey(PatronSchema),
            patronColor: Schema.optionalKey(PatronColorSchema),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayer: t.procedure.output(Schema.toStandardSchemaV1(Top10sSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPlayerTopNbPerfType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({ jsonSchemaExamples: [100] }),
          perfType: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['bullet'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaderboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          trophies: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          rank: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fideId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserExtendedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameRatingHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(RatingHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernamePerfPerf: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, perf: PerfTypeSchema })),
    )
    .output(Schema.toStandardSchemaV1(PerfStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameActivity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDaily: t.procedure
    .output(Schema.toStandardSchemaV1(PuzzleAndGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PuzzleAndGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          angle: Schema.optionalKey(Schema.String),
          difficulty: Schema.optionalKey(
            Schema.Literals(['easiest', 'easier', 'normal', 'harder', 'hardest']),
          ),
          color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleAndGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleBatchAngle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          angle: Schema.String.annotate({ jsonSchemaExamples: ['mix'] }),
          difficulty: Schema.optionalKey(
            Schema.Literals(['easiest', 'easier', 'normal', 'harder', 'hardest']),
          ),
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
            .annotate({ jsonSchemaExamples: [10] }),
          color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleBatchSelectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPuzzleBatchAngle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          angle: Schema.String.annotate({ jsonSchemaExamples: ['mix'] }),
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          solutions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                win: Schema.optionalKey(Schema.Boolean),
                rated: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleBatchSolveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          before: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
          since: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleReplayDaysTheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ days: Schema.Number.check(Schema.isInt()), theme: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleReplaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDashboardDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStormDashboardUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          days: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(365),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PuzzleStormDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRacer: t.procedure.output(Schema.toStandardSchemaV1(PuzzleRacerSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRacerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PuzzleRaceResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          rank: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccount: t.procedure.output(Schema.toStandardSchemaV1(UserExtendedSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountEmail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPreferences: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefs: Schema.optionalKey(UserPreferencesSchema),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountKid: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ kid: Schema.optionalKey(Schema.Boolean) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountKid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ v: Schema.Boolean })))
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGameGameIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpectatorGameChatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameCurrentGame: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          since: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
          until: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
          max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          vs: Schema.optionalKey(Schema.String),
          rated: Schema.optionalKey(Schema.Boolean),
          perfType: Schema.optionalKey(PerfTypeSchema),
          color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
          analysed: Schema.optionalKey(Schema.Boolean),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ongoing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          finished: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          lastFen: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          withBookmarked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.Literals(['dateAsc', 'dateDesc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('dateDesc')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGamesExportIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesByUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withCurrentGames: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamId: Schema.String.annotate({
            description:
              'Arbitrary stream ID that you can later use to add game IDs to the stream.',
            jsonSchemaExamples: ['myAppName-someRandomId'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamIdAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamId: Schema.String.annotate({
            description:
              'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
            jsonSchemaExamples: ['myAppName-someRandomId'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPlaying: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(9))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nbMyTurn: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of games where it is my turn to play',
          }),
          nowPlaying: Schema.Array(
            Schema.Struct({
              fullId: Schema.String,
              gameId: Schema.String,
              fen: Schema.String,
              color: GameColorSchema,
              lastMove: Schema.String,
              source: GameSourceSchema,
              status: Schema.optionalKey(GameStatusSchema),
              variant: VariantSchema,
              speed: SpeedSchema,
              perf: PerfTypeSchema,
              rated: Schema.Boolean,
              rating: Schema.Number.check(Schema.isInt()),
              hasMoved: Schema.Boolean,
              opponent: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    username: Schema.String,
                    rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['id', 'username', 'rating', 'ratingDiff'].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(Schema.Struct({ id: Schema.Null, username: Schema.String }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'username'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Null,
                    username: Schema.String,
                    ai: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'AI level, from 1 to 8.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'username', 'ai'].includes(key)),
                  ),
                ),
              ]),
              isMyTurn: Schema.Boolean,
              secondsLeft: Schema.Number.check(Schema.isInt()),
              tournamentId: Schema.optionalKey(Schema.String),
              swissId: Schema.optionalKey(Schema.String),
              winner: Schema.optionalKey(GameColorSchema),
              ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ).annotate({ description: "Games I'm currently playing" }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamGameId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['LuGQwhBb'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The game ID' })),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The game URL',
            }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
          until: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
          ),
          max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          lastFen: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.Literals(['dateAsc', 'dateDesc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('dateDesc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server: Schema.Struct({
            date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the deployed server was built' }),
            commit: Schema.String.annotate({
              description: 'Git commit hash of the deployed lila version',
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvChannels: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvFeed: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannelFeed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournament: t.procedure
    .output(Schema.toStandardSchemaV1(ArenaTournamentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournament: t.procedure
    .output(Schema.toStandardSchemaV1(ArenaTournamentFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArenaTournamentFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ArenaTournamentFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdTerminate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentTeamBattleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArenaTournamentFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          player: Schema.optionalKey(Schema.String),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          nb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sheet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          teams: Schema.Array(
            Schema.Struct({
              rank: Schema.Number.check(Schema.isInt()),
              id: Schema.String,
              score: Schema.Number.check(Schema.isInt()),
              players: Schema.Array(
                Schema.Struct({
                  user: LightUserSchema,
                  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentCreated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          nb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          status: Schema.optionalKey(Schema.Literals([10, 20, 30])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentPlayed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          nb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          performance: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissNewTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SwissTournamentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SwissTournamentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SwissTournamentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdScheduleNextRound: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdTerminate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['W5FrxusN'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          player: Schema.optionalKey(Schema.String),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          nb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdSwiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          status: Schema.optionalKey(SwissStatusSchema),
          createdBy: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdChapterIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          chapterId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          variations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          orientation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          variations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          orientation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiStudyStudyIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudy: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdImportPgn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ studyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StudyImportPgnChaptersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          chapterId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdMoves: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          chapterId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsernameExportPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          variations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          orientation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          topics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStudyStudyIdChapterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          chapterId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          html: Schema.optionalKey(Schema.Boolean),
          live: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          html: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastTopSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastByUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          html: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.Number.check(Schema.isInt()),
          maxPerPage: Schema.Number.check(Schema.isInt()),
          currentPageResults: Schema.Array(BroadcastByUserSchema),
          nbResults: Schema.Number.check(Schema.isInt()),
          previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
          nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
          nbPages: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.Number.check(Schema.isInt()),
          maxPerPage: Schema.Number.check(Schema.isInt()),
          currentPageResults: Schema.Array(BroadcastWithLastRoundSchema),
          previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
          nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastWithRoundsAndFullGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentSlug: Schema.String,
          broadcastRoundSlug: Schema.String,
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastRoundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdPush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastPgnPushSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastTourBroadcastTourIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTourId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastGroupBroadcastGroupIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentIdPgn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          comments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastMyRounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              jsonSchemaExamples: [20],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(FIDEPlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(FIDEPlayerRatingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['Erigaisi Arjun'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FIDEPlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSimul: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pending: Schema.optionalKey(Schema.Array(SimulSchema)),
          created: Schema.optionalKey(Schema.Array(SimulSchema)),
          started: Schema.optionalKey(Schema.Array(SimulSchema)),
          finished: Schema.optionalKey(Schema.Array(SimulSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamPaginatorJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamOfUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['coders'] })),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamPaginatorJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
          full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdArena: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          status: Schema.optionalKey(ArenaStatusNameSchema),
          createdBy: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          declined: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamRequestWithUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdKickUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamerLive: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = LightUserSchema
            const M1 = Schema.Struct({
              stream: Schema.optionalKey(
                Schema.Struct({
                  service: Schema.optionalKey(Schema.Literals(['twitch', 'youtube'])),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The stream title' }),
                  ),
                  lang: Schema.optionalKey(Schema.String),
                }),
              ),
              streamer: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  headline: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  twitch: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  youtube: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  image: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrosstableUser1User2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user1: Schema.String,
          user2: Schema.String,
          matchup: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrosstableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayerAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
          ),
          exists: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          object: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          names: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          friend: Schema.optionalKey(Schema.Boolean),
          team: Schema.optionalKey(Schema.String),
          tour: Schema.optionalKey(Schema.String),
          swiss: Schema.optionalKey(Schema.String),
          teacher: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(Schema.String),
          Schema.Struct({ result: Schema.optionalKey(Schema.Array(LightUserOnlineSchema)) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserNoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRelFollowUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnfollowUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelBlockUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnblockUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamEvent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBoardSeek: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String }).annotate({
          description: 'Only happens when doing a correspondence seek.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameStreamGameId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdMoveMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          move: Schema.String.annotate({ jsonSchemaExamples: ['e2e4'] }),
          offeringDraw: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameGameIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerGameChatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdAbort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdResign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdDrawAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          accept: Schema.Union([Schema.Boolean, Schema.Literal('yes')]).annotate({
            jsonSchemaExamples: ['yes'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdTakebackAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          accept: Schema.Union([Schema.Boolean, Schema.Literal('yes')]).annotate({
            jsonSchemaExamples: ['yes'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimVictory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimDraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdBerserk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotOnline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nb: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(512),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotAccountUpgrade: t.procedure.output(Schema.toStandardSchemaV1(OkSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBotGameStreamGameId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdMoveMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          move: Schema.String.annotate({ jsonSchemaExamples: ['e2e4'] }),
          offeringDraw: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotGameGameIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerGameChatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdAbort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdResign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdDrawAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          accept: Schema.Union([Schema.Boolean, Schema.Literal('yes')]).annotate({
            jsonSchemaExamples: ['yes'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdTakebackAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          accept: Schema.Union([Schema.Boolean, Schema.Literal('yes')]).annotate({
            jsonSchemaExamples: ['yes'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimVictory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimDraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallenge: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in: Schema.optionalKey(
            Schema.Array(ChallengeJsonSchema).annotate({
              description: 'Incoming challenges i.e. targeted at you',
            }),
          ),
          out: Schema.optionalKey(
            Schema.Array(ChallengeJsonSchema).annotate({
              description: 'Outgoing challenges i.e. created by you',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['LeelaChess'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChallengeJsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallengeChallengeIdShow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ challengeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChallengeJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          opponentToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeAi: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 8, {
                expected: 'a string of 8 characters',
              }),
            ),
          ),
          variant: Schema.optionalKey(VariantSchema),
          speed: Schema.optionalKey(SpeedSchema),
          perf: Schema.optionalKey(PerfTypeSchema),
          rated: Schema.optionalKey(Schema.Boolean),
          fen: Schema.optionalKey(Schema.String),
          turns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source: Schema.optionalKey(GameSourceSchema),
          status: Schema.optionalKey(GameStatusSchema),
          createdAt: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          player: Schema.optionalKey(GameColorSchema),
          fullId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeOpen: t.procedure
    .output(Schema.toStandardSchemaV1(ChallengeOpenJsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeGameIdStartClocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ description: 'ID of the game' }),
          token1: Schema.String,
          token2: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairing: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ bulks: Schema.Array(BulkPairingSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkPairing: t.procedure
    .output(Schema.toStandardSchemaV1(BulkPairingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkPairingIdStartClocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the bulk pairing',
            jsonSchemaExamples: ['5IrD6Gzz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the bulk pairing',
            jsonSchemaExamples: ['5IrD6Gzz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkPairingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBulkPairingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the bulk pairing',
            jsonSchemaExamples: ['5IrD6Gzz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingIdGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the bulk pairing',
            jsonSchemaExamples: ['5IrD6Gzz'],
          }),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoundGameIdAddTimeSeconds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ description: 'ID of the game' }),
          seconds: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(60),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTokenAdminChallenge: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fen: Schema.String,
          multiPv: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          variant: Schema.optionalKey(VariantKeySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEvalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngine: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalEngineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngine: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalEngineRegistrationSchema))
    .output(Schema.toStandardSchemaV1(ExternalEngineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalEngineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiExternalEngineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description: 'Display name of the engine.',
            jsonSchemaExamples: ['Stockfish 15'],
          }),
          maxThreads: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65536),
          ).annotate({
            description: 'Maximum number of available threads.',
            jsonSchemaExamples: [8],
          }),
          maxHash: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1048576),
          ).annotate({
            description: 'Maximum available hash table size, in MiB.',
            jsonSchemaExamples: [2048],
          }),
          variants: Schema.optionalKey(
            Schema.Array(UciVariantSchema).annotate({
              description: 'Optional list of supported chess variants.',
            }),
          ),
          providerSecret: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 16, {
              expected: 'a string of at least 16 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
            jsonSchemaExamples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'],
          }),
          providerData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalEngineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalEngineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineIdAnalyse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          clientSecret: Schema.String.annotate({ jsonSchemaExamples: ['ees_mdF2hK0hlKGSPeC6'] }),
          work: ExternalEngineWorkSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerSecret: Schema.String.annotate({
            jsonSchemaExamples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          work: ExternalEngineWorkSchema,
          engine: ExternalEngineSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWorkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['aingoohiJee2sius'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type: Schema.String,
          access_token: Schema.String,
          expires_in: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTokenTest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.Struct({
              userId: Schema.optionalKey(Schema.String),
              scopes: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comma-separated list of scopes. Empty string if the token has no scopes.',
                }),
              ),
              expires: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Unix-timestamp in milliseconds or null if the token never expires.',
                }),
              ),
            }),
            Schema.Null,
          ]),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
