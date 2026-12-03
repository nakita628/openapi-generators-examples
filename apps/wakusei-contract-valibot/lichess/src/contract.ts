import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ArenaStatusNameSchema,
  ArenaTournamentFullSchema,
  ArenaTournamentsSchema,
  BroadcastByUserSchema,
  BroadcastPgnPushSchema,
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastTopSchema,
  BroadcastWithLastRoundSchema,
  BroadcastWithRoundsAndFullGroupSchema,
  BroadcastWithRoundsSchema,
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
  LightUserOnlineSchema,
  LightUserSchema,
  OkSchema,
  OpeningExplorerLichessSchema,
  OpeningExplorerMastersSchema,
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
  TablebaseJsonSchema,
  TeamPaginatorJsonSchema,
  TeamRequestWithUserSchema,
  TeamSchema,
  TeamUpdatesOfTeamSchema,
  TeamUpdatesSchema,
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
} from './components'

export const contract = {
  getApiUsersStatus: oc
    .route({
      method: 'GET',
      path: '/api/users/status',
      tags: ['Users'],
      summary: 'Get real-time users status',
      description:
        "Read the `online`, `playing` and `streaming` flags of several users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\nUse it to track players and know when they're connected on lichess and playing games.\n",
      successDescription: 'The list of users and their respective statuses.',
    })
    .input(
      v.object({
        ids: v.string(),
        withSignal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withGameIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withGameMetas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    ),
  getApiPlayer: oc
    .route({
      method: 'GET',
      path: '/api/player',
      tags: ['Users'],
      summary: 'Get all top 10',
      description:
        'Get the top 10 players for each speed and variant.\nSee <https://lichess.org/player>.\n',
      successDescription: 'The list of variants with their respective top players.',
    })
    .output(Top10sSchema),
  getApiPlayerTopNbPerfType: oc
    .route({
      method: 'GET',
      path: '/api/player/top/{nb}/{perfType}',
      tags: ['Users'],
      summary: 'Get one leaderboard',
      description:
        'Get the leaderboard for a single speed or variant (a.k.a. `perfType`).\nThere is no leaderboard for correspondence or puzzles.\nSee <https://lichess.org/player/top/bullet>.\n',
      successDescription: 'The list of top players for the variant.',
    })
    .input(
      v.object({
        nb: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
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
    ),
  getApiUserUsername: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}',
      tags: ['Users'],
      summary: 'Get user public data',
      description: 'Read public data of a user.\n',
      successDescription: 'The information of the user.',
    })
    .input(
      v.object({
        username: v.string(),
        trophies: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        profile: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        rank: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fideId: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(UserExtendedSchema),
  getApiUserUsernameRatingHistory: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/rating-history',
      tags: ['Users'],
      summary: 'Get rating history of a user',
      description:
        'Read rating history of a user, for all perf types.\nThere is at most one entry per day.\nFormat of an entry is `[year, month, day, rating]`.\n`month` starts at zero (January).\n\nNote: Rating history is generated on demand by [Authenticated OAuth requests](#description/authentication).\nUnauthenticated requests will return a cached version of the rating history if present, otherwise an empty array.\n',
      successDescription: 'The rating history of the user.',
    })
    .input(v.object({ username: v.string() }))
    .output(RatingHistorySchema),
  getApiUserUsernamePerfPerf: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/perf/{perf}',
      tags: ['Users'],
      summary: 'Get performance statistics of a user',
      description:
        'Read performance statistics of a user, for a single performance.\nSimilar to the [performance pages on the website](https://lichess.org/@/thibault/perf/bullet).\n',
      successDescription: 'The performance statistics of the user',
    })
    .input(v.object({ username: v.string(), perf: PerfTypeSchema }))
    .output(PerfStatSchema),
  getApiUserUsernameActivity: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/activity',
      tags: ['Users'],
      summary: 'Get user activity',
      description: 'Read data to generate the activity feed of a user.\n',
      successDescription: 'The activity feed of the user.',
    })
    .input(v.object({ username: v.string() }))
    .output(v.array(UserActivitySchema)),
  getApiPuzzleDaily: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/daily',
      tags: ['Puzzles'],
      summary: 'Get the daily puzzle',
      description: 'Get the daily Lichess puzzle in JSON format.\n',
      successDescription: 'The daily puzzle.',
    })
    .output(PuzzleAndGameSchema),
  getApiPuzzleId: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/{id}',
      tags: ['Puzzles'],
      summary: 'Get a puzzle by its ID',
      description: 'Get a single Lichess puzzle in JSON format.',
      successDescription: 'The requested puzzle.',
    })
    .input(v.object({ id: v.string() }))
    .output(PuzzleAndGameSchema),
  getApiPuzzleNext: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/next',
      tags: ['Puzzles'],
      summary: 'Get a new puzzle',
      description:
        'Get a random Lichess puzzle in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      successDescription: 'The requested puzzle.',
    })
    .input(
      v.object({
        angle: v.optional(v.string()),
        difficulty: v.optional(v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest'])),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    )
    .output(PuzzleAndGameSchema),
  getApiPuzzleBatchAngle: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/batch/{angle}',
      tags: ['Puzzles'],
      summary: 'Get multiple puzzles at once',
      description:
        'Get a batch of random Lichess puzzles in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      successDescription: 'The requested puzzles.',
    })
    .input(
      v.object({
        angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })),
        difficulty: v.optional(v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest'])),
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '15',
            ),
            v.metadata({ examples: [10], default: 15 }),
          ),
        ),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    )
    .output(PuzzleBatchSelectSchema),
  postApiPuzzleBatchAngle: oc
    .route({
      method: 'POST',
      path: '/api/puzzle/batch/{angle}',
      tags: ['Puzzles'],
      summary: 'Solve multiple puzzles at once',
      description: 'Set puzzles as solved and update ratings.\n',
      successDescription:
        'The solved puzzles, named `rounds`, and a new puzzle batch named `puzzles`.',
    })
    .input(
      v.object({
        angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })),
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(50),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
        solutions: v.optional(
          v.array(v.partial(v.object({ id: v.string(), win: v.boolean(), rated: v.boolean() }))),
        ),
      }),
    )
    .output(PuzzleBatchSolveResponseSchema),
  getApiPuzzleActivity: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/activity',
      tags: ['Puzzles'],
      summary: 'Get your puzzle activity',
      description:
        'Download your puzzle activity in [ndjson](#description/streaming-with-nd-json) format.\nPuzzle activity is sorted by reverse chronological order (most recent first)\nWe recommend streaming the response, for it can be very long.\n',
      successDescription: 'The puzzle activity of the logged in user.',
    })
    .input(
      v.object({
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
      }),
    ),
  getApiPuzzleReplayDaysTheme: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/replay/{days}/{theme}',
      tags: ['Puzzles'],
      summary: 'Get puzzles to replay',
      description: 'Gets the puzzle IDs of remaining puzzles to re-attempt in JSON format.',
      successDescription: 'The requested puzzles to replay.',
    })
    .input(
      v.object({
        days: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        theme: v.string(),
      }),
    )
    .output(PuzzleReplaySchema),
  getApiPuzzleDashboardDays: oc
    .route({
      method: 'GET',
      path: '/api/puzzle/dashboard/{days}',
      tags: ['Puzzles'],
      summary: 'Get your puzzle dashboard',
      description:
        'Download your [puzzle dashboard](https://lichess.org/training/dashboard/30/dashboard) as JSON.\nAlso includes all puzzle themes played, with aggregated results.\nAllows re-creating the [improvement/strengths](https://lichess.org/training/dashboard/30/improvementAreas) interfaces.\n',
      successDescription: 'The puzzle dashboard of the logged in user.',
    })
    .input(
      v.object({
        days: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    )
    .output(PuzzleDashboardSchema),
  getApiStormDashboardUsername: oc
    .route({
      method: 'GET',
      path: '/api/storm/dashboard/{username}',
      tags: ['Puzzles'],
      summary: 'Get the storm dashboard of a player',
      description:
        'Download the [storm dashboard](https://lichess.org/storm/dashboard/mrbasso) of any player as JSON.\nContains the aggregated highscores, and the history of storm runs aggregated by days.\nUse `?days=0` if you only care about the highscores.\n',
      successDescription: 'The storm dashboard of a player.',
    })
    .input(
      v.object({
        username: v.string(),
        days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 365 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(365),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(PuzzleStormDashboardSchema),
  postApiRacer: oc
    .route({
      method: 'POST',
      path: '/api/racer',
      tags: ['Puzzles'],
      summary: 'Create and join a puzzle race',
      description:
        'Create a new private [puzzle race](https://lichess.org/racer).\nThe Lichess user who creates the race must join the race page,\nand manually start the race when enough players have joined.\n- <https://lichess.org/racer>\n',
      successDescription: 'The new puzzle race.',
    })
    .output(PuzzleRacerSchema),
  getApiRacerId: oc
    .route({
      method: 'GET',
      path: '/api/racer/{id}',
      tags: ['Puzzles'],
      summary: 'Get puzzle race results',
      description:
        'Get the results of a [puzzle race](https://lichess.org/racer).\nReturns information about players, puzzles, and the current status of the race.\n- <https://lichess.org/racer>\n\nNote that Lichess puzzle races are not persisted, and are only available\nfor 30 minutes. After that delay, they are permanently deleted.\n',
      successDescription: 'The puzzle race results.',
    })
    .input(v.object({ id: v.string() }))
    .output(PuzzleRaceResultsSchema),
  postApiUsers: oc
    .route({
      method: 'POST',
      path: '/api/users',
      tags: ['Users'],
      summary: 'Get users by ID',
      description:
        'Get up to 300 users by their IDs. Users are returned in the same order as the IDs.\nThe method is `POST` to allow a longer list of IDs to be sent in the request body.\nPlease do not try to download all the Lichess users with this endpoint, or any other endpoint.\nAn API is not a way to fully export a website. We do not provide a full download of the Lichess users.\nThis endpoint is limited to 10,000 users every 10 minutes, and 150,000 every day, when the request is authenticated.\nFewer when the request is anonymous.\n',
      successDescription: 'The list of users.',
    })
    .input(
      v.object({
        profile: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        rank: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getApiAccount: oc
    .route({
      method: 'GET',
      path: '/api/account',
      tags: ['Account'],
      summary: 'Get my profile',
      description: 'Public information about the logged in user.\n',
      successDescription: 'The public information about the logged in user.',
    })
    .output(UserExtendedSchema),
  getApiAccountEmail: oc
    .route({
      method: 'GET',
      path: '/api/account/email',
      tags: ['Account'],
      summary: 'Get my email address',
      description: 'Read the email address of the logged in user.\n',
      successDescription: 'The email address of the logged in user.',
    })
    .output(v.partial(v.object({ email: v.string() }))),
  getApiAccountPreferences: oc
    .route({
      method: 'GET',
      path: '/api/account/preferences',
      tags: ['Account'],
      summary: 'Get my preferences',
      description:
        'Read the preferences of the logged in user.\n- <https://lichess.org/account/preferences/game-display>\n- <https://github.com/ornicar/lila/blob/master/modules/pref/src/main/Pref.scala>\n',
      successDescription: 'The preferences of the logged in user.',
    })
    .output(v.partial(v.object({ prefs: UserPreferencesSchema, language: v.string() }))),
  getApiAccountKid: oc
    .route({
      method: 'GET',
      path: '/api/account/kid',
      tags: ['Account'],
      summary: 'Get my kid mode status',
      description:
        'Read the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      successDescription: 'The kid mode status of the logged in user.',
    })
    .output(v.partial(v.object({ kid: v.boolean() }))),
  postApiAccountKid: oc
    .route({
      method: 'POST',
      path: '/api/account/kid',
      tags: ['Account'],
      summary: 'Set my kid mode status',
      description:
        'Set the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      successDescription: 'The kid mode status was set successfully for the logged in user.',
    })
    .input(
      v.object({
        v: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    )
    .output(OkSchema),
  getGameExportGameId: oc
    .route({
      method: 'GET',
      path: '/game/export/{gameId}',
      tags: ['Games'],
      summary: 'Export one game',
      description:
        'Download one game in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      successDescription: 'The game representation.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.codePoints(8)),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        withBookmarked: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema])),
  getApiGameGameIdChat: oc
    .route({
      method: 'GET',
      path: '/api/game/{gameId}/chat',
      tags: ['Games'],
      summary: 'Fetch the spectator game chat',
      description:
        'Get the messages posted in the public spectator chat of a game.\n\nGames also have a private players chat, which only the 2 players can see.\n',
      successDescription: 'The messages posted in the chat.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(SpectatorGameChatSchema),
  getApiUserUsernameCurrentGame: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/current-game',
      tags: ['Games'],
      summary: 'Export ongoing game of a user',
      description:
        'Download the ongoing game, or the last game played, of a user.\nAvailable in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      successDescription:
        'The ongoing (or last) game of a user.\nThis may be in either PGN or JSON format, depending on the `Accept` header of your request.\n',
    })
    .input(
      v.object({
        username: v.string(),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema])),
  getApiGamesUserUsername: oc
    .route({
      method: 'GET',
      path: '/api/games/user/{username}',
      tags: ['Games'],
      summary: 'Export games of a user',
      description:
        'Download all games of any user in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n<https://lichess.org/@/german11> for instance has more than 500,000 games.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n  - Authenticated, downloading your own games: 60 games per second\n',
      successDescription: 'The games of the user.',
    })
    .input(
      v.object({
        username: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        vs: v.optional(v.string()),
        rated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        perfType: v.optional(PerfTypeSchema),
        color: v.optional(v.picklist(['white', 'black'])),
        analysed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        ongoing: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        finished: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        lastFen: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        withBookmarked: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort: v.optional(v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc')),
      }),
    ),
  postApiGamesExportIds: oc
    .route({
      method: 'POST',
      path: '/api/games/export/_ids',
      tags: ['Games'],
      summary: 'Export games by IDs',
      description:
        'Download games by IDs in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\nGames are sorted by reverse chronological order (most recent first)\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n300 IDs can be submitted.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      successDescription: 'The representation of the games.',
    })
    .input(
      v.object({
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema])),
  postApiStreamGamesByUsers: oc
    .route({
      method: 'POST',
      path: '/api/stream/games-by-users',
      tags: ['Games'],
      summary: 'Stream games of users',
      description:
        'Stream the games played between a list of users, in real time.\nOnly games where **both players** are part of the list are included.\nThe stream emits an event each time a game is started or finished.\nTo also get all current ongoing games at the beginning of the stream, use the `withCurrentGames` flag.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of users: 300.\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n',
      successDescription: 'The stream of the games played between the users.',
    })
    .input(
      v.object({
        withCurrentGames: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postApiStreamGamesStreamId: oc
    .route({
      method: 'POST',
      path: '/api/stream/games/{streamId}',
      tags: ['Games'],
      summary: 'Stream games by IDs',
      description:
        'Creates a stream of games from an arbitrary streamId, and a list of game IDs.\nThe stream first outputs the games that already exists, then emits an event each time a game is started or finished.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of games: 500 for anonymous requests, or 1000 for [OAuth2 authenticated](#description/authentication) requests.\nWhile the stream is open, it is possible to [add new game IDs to watch](#tag/games/POST/api/stream/games/{streamId}/add).\n',
      successDescription: 'The stream of the games matching the requested IDs.',
    })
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
    ),
  postApiStreamGamesStreamIdAdd: oc
    .route({
      method: 'POST',
      path: '/api/stream/games/{streamId}/add',
      tags: ['Games'],
      summary: 'Add game IDs to stream',
      description:
        'Add new game IDs for [an existing stream](#tag/games/POST/api/stream/games/{streamId}) to watch.\nThe stream will immediately outputs the games that already exists, then emit an event each time a game is started or finished.\n',
      successDescription: 'The game IDs have been added to the stream.',
    })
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
    .output(OkSchema),
  getApiAccountPlaying: oc
    .route({
      method: 'GET',
      path: '/api/account/playing',
      tags: ['Games'],
      summary: 'Get my ongoing games',
      description:
        'Get the ongoing games of the current user.\nReal-time and correspondence games are included.\nThe most urgent games are listed first.\n',
      successDescription: 'The ongoing games of the logged in user.',
    })
    .input(
      v.object({
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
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
    ),
  getApiStreamGameId: oc
    .route({
      method: 'GET',
      path: '/api/stream/game/{id}',
      tags: ['Games'],
      summary: 'Stream moves of a game',
      description:
        'Stream positions and moves of any ongoing game, in [ndjson](#description/streaming-with-nd-json).\nA description of the game is sent as a first message.\nThen a message is sent each time a move is played.\nFinally, a description of the game is sent when it finishes, and the stream is closed.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\nNo more than 8 game streams can be opened at the same time from the same IP address.\n',
      successDescription: 'The stream of the game moves.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['LuGQwhBb'] })) })),
  postApiImport: oc
    .route({
      method: 'POST',
      path: '/api/import',
      tags: ['Games'],
      summary: 'Import one game',
      description:
        'Import a game from PGN. See <https://lichess.org/paste>.\nRate limiting: 200 games per hour for OAuth requests, 100 games per hour for anonymous requests.\nTo broadcast ongoing games, consider [pushing to a broadcast instead](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push).\nTo analyse a position or a line, just construct an analysis board URL (most standard tags supported if URL-encoded):\n[https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+](https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+)\n',
      successDescription: 'The game was successfully imported.',
    })
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The game ID')),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('The game URL')),
        }),
      ),
    ),
  getApiGamesExportImports: oc.route({
    method: 'GET',
    path: '/api/games/export/imports',
    tags: ['Games'],
    summary: 'Export your imported games',
    description: 'Download all games imported by you. Games are exported in PGN format.',
    successDescription: 'Imported games in PGN format',
  }),
  getApiGamesExportBookmarks: oc
    .route({
      method: 'GET',
      path: '/api/games/export/bookmarks',
      tags: ['Games'],
      summary: 'Export your bookmarked games',
      description:
        'Download all games bookmarked by you, in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n',
      successDescription: 'The bookmarked games of the user.',
    })
    .input(
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        lastFen: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort: v.optional(v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc')),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema])),
  postBookmarkGameId: oc
    .route({
      method: 'POST',
      path: '/bookmark/{gameId}',
      tags: ['Games'],
      summary: 'Bookmark a game',
      description:
        'Add or remove a bookmark on a game, for the logged in user.\nBy default, the bookmark is toggled: added if absent, removed if present.\nUse the `v` parameter to explicitly set the bookmark instead, making the request idempotent.\nBookmarked games can be downloaded with the [export your bookmarked games](#tag/games/GET/api/games/export/bookmarks) endpoint.\n',
      successStatus: 204,
      successDescription: 'The bookmark was successfully added or removed.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        v: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getApiVersion: oc
    .route({
      method: 'GET',
      path: '/api/version',
      tags: ['Server'],
      summary: 'Get server version',
      description:
        'Get the date and git commit of the server code currently deployed.\nSource code: [github.com/lichess-org/lila](https://github.com/lichess-org/lila).\n',
      successDescription: 'The server version.',
    })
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
    ),
  getApiTvChannels: oc
    .route({
      method: 'GET',
      path: '/api/tv/channels',
      tags: ['TV'],
      summary: 'Get current TV games',
      description:
        'Get basic info about the best games being played for each speed and variant,\nbut also computer games and bot games.\nSee [lichess.org/tv](https://lichess.org/tv).\n',
      successDescription: 'The list of games being played for each speed and variant.',
    })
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
    ),
  getApiTvFeed: oc.route({
    method: 'GET',
    path: '/api/tv/feed',
    tags: ['TV'],
    summary: 'Stream current TV game',
    description:
      'Stream positions and moves of the current [TV game](https://lichess.org/tv) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/feed`.\n',
    successDescription: 'The stream of the current TV game.',
  }),
  getApiTvChannelFeed: oc
    .route({
      method: 'GET',
      path: '/api/tv/{channel}/feed',
      tags: ['TV'],
      summary: 'Stream current TV game of a TV channel',
      description:
        "Stream positions and moves of a current [TV channel's game](https://lichess.org/tv/rapid) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/rapid/feed`.\n",
      successDescription: 'The stream of the current TV game of a TV channel.',
    })
    .input(v.object({ channel: v.string() })),
  getApiTvChannel: oc
    .route({
      method: 'GET',
      path: '/api/tv/{channel}',
      tags: ['TV'],
      summary: 'Get best ongoing games of a TV channel',
      description:
        'Get a list of ongoing games for a given TV channel. Similar to [lichess.org/games](https://lichess.org/games).\nAvailable in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      successDescription: 'The representation of the games.',
    })
    .input(
      v.object({
        channel: v.string(),
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(30),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiTournament: oc
    .route({
      method: 'GET',
      path: '/api/tournament',
      tags: ['Tournaments (Arena)'],
      summary: 'Get current tournaments',
      description:
        'Get recently active and finished tournaments.\nThis API is used to display the [Lichess tournament schedule](https://lichess.org/tournament).\n',
      successDescription: 'The list of current tournaments.',
    })
    .output(ArenaTournamentsSchema),
  postApiTournament: oc
    .route({
      method: 'POST',
      path: '/api/tournament',
      tags: ['Tournaments (Arena)'],
      summary: 'Create a new Arena tournament',
      description:
        'Create a public or private Arena tournament.\nThis endpoint mirrors the form on <https://lichess.org/tournament/new>.\nYou can create up to 12 public tournaments per day, or 24 private tournaments.\nA team battle can be created by specifying the `teamBattleByTeam` argument.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      successDescription: 'The Arena tournament has been successfully created.',
    })
    .output(ArenaTournamentFullSchema),
  getApiTournamentId: oc
    .route({
      method: 'GET',
      path: '/api/tournament/{id}',
      tags: ['Tournaments (Arena)'],
      summary: 'Get info about an Arena tournament',
      description:
        "Get detailed info about recently finished, current, or upcoming tournament's duels, player standings, and other info.\n",
      successDescription: 'The information of the Arena tournament.',
    })
    .input(
      v.object({
        id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(ArenaTournamentFullSchema),
  postApiTournamentId: oc
    .route({
      method: 'POST',
      path: '/api/tournament/{id}',
      tags: ['Tournaments (Arena)'],
      summary: 'Update an Arena tournament',
      description:
        'Update an Arena tournament.\nBe mindful not to make important changes to ongoing tournaments.\nCan be used to update a team battle.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      successDescription: 'The Arena tournament was successfully updated.',
    })
    .input(v.object({ id: v.string() }))
    .output(ArenaTournamentFullSchema),
  postApiTournamentIdJoin: oc
    .route({
      method: 'POST',
      path: '/api/tournament/{id}/join',
      tags: ['Tournaments (Arena)'],
      summary: 'Join an Arena tournament',
      description:
        'Join an Arena tournament, possibly with a password and/or a team.\nAlso unpauses if you had previously [paused](#tag/arena-tournaments/POST/api/tournament/{id}/withdraw) the tournament.\n',
      successDescription: 'The tournament was successfully joined.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema),
  postApiTournamentIdWithdraw: oc
    .route({
      method: 'POST',
      path: '/api/tournament/{id}/withdraw',
      tags: ['Tournaments (Arena)'],
      summary: 'Pause or leave an Arena tournament',
      description:
        "Leave a future Arena tournament, or take a break on an ongoing Arena tournament.\nIt's possible to join again later. Points and streaks are preserved.\n",
      successDescription: 'The tournament was successfully paused or left.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema),
  postApiTournamentIdTerminate: oc
    .route({
      method: 'POST',
      path: '/api/tournament/{id}/terminate',
      tags: ['Tournaments (Arena)'],
      summary: 'Terminate an Arena tournament',
      description: 'Terminate an Arena tournament\n',
      successDescription: 'The tournament was successfully terminated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema),
  postApiTournamentTeamBattleId: oc
    .route({
      method: 'POST',
      path: '/api/tournament/team-battle/{id}',
      tags: ['Tournaments (Arena)'],
      summary: 'Update a team battle',
      description:
        'Set the teams and number of leaders of a team battle.\nTo update the other attributes of a team battle, use the [tournament update endpoint](#tag/arena-tournaments/POST/api/tournament/{id}).\n',
      successDescription: 'The team battle tournament was successfully updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.codePoints(8)) }))
    .output(ArenaTournamentFullSchema),
  getApiTournamentIdGames: oc
    .route({
      method: 'GET',
      path: '/api/tournament/{id}/games',
      tags: ['Tournaments (Arena)'],
      summary: 'Export games of an Arena tournament',
      description:
        'Download games of a tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      successDescription: 'The list of games of an Arena tournament.',
    })
    .input(
      v.object({
        id: v.string(),
        player: v.optional(v.string()),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiTournamentIdResults: oc
    .route({
      method: 'GET',
      path: '/api/tournament/{id}/results',
      tags: ['Tournaments (Arena)'],
      summary: 'Get results of an Arena tournament',
      description:
        'Players of an Arena tournament, with their score and performance, sorted by rank (best first).\n**Players are streamed as [ndjson](#description/streaming-with-nd-json)**, i.e. one JSON object per line.\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      successDescription: 'The results of the Arena tournament.',
    })
    .input(
      v.object({
        id: v.string(),
        nb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        sheet: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiTournamentIdTeams: oc
    .route({
      method: 'GET',
      path: '/api/tournament/{id}/teams',
      tags: ['Tournaments (Arena)'],
      summary: 'Get team standing of a team battle',
      description:
        'Teams of a team battle tournament, with top players, sorted by rank (best first).\n',
      successDescription:
        'The list of teams of a team battle tournament, with their respective top players.',
    })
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
    ),
  getApiUserUsernameTournamentCreated: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/tournament/created',
      tags: ['Tournaments (Arena)'],
      summary: 'Get tournaments created by a user',
      description:
        'Get all tournaments created by a given user.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      successDescription: 'The list of tournaments created by the user.',
    })
    .input(
      v.object({
        username: v.string(),
        nb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [10, 20, 30] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(10), v.literal(20), v.literal(30)]),
          ),
        ),
      }),
    ),
  getApiUserUsernameTournamentPlayed: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/tournament/played',
      tags: ['Tournaments (Arena)'],
      summary: 'Get tournaments played by a user',
      description:
        'Get all tournaments played by a given user.\nTournaments are sorted by reverse chronological order of start date (last played first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      successDescription: 'The list of tournaments played by the user.',
    })
    .input(
      v.object({
        username: v.string(),
        nb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        performance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postApiSwissNewTeamId: oc
    .route({
      method: 'POST',
      path: '/api/swiss/new/{teamId}',
      tags: ['Tournaments (Swiss)'],
      summary: 'Create a new Swiss tournament',
      description:
        'Create a Swiss tournament for your team.\nThis endpoint mirrors the Swiss tournament form from your team pagee.\nYou can create up to 12 tournaments per day.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      successDescription: 'The Swiss tournament was successfully created.',
    })
    .input(v.object({ teamId: v.string() }))
    .output(SwissTournamentSchema),
  getApiSwissId: oc
    .route({
      method: 'GET',
      path: '/api/swiss/{id}',
      tags: ['Tournaments (Swiss)'],
      summary: 'Get info about a Swiss tournament',
      description: 'Get detailed info about a Swiss tournament.\n',
      successDescription: 'The information of the Swiss tournament.',
    })
    .input(v.object({ id: v.string() }))
    .output(SwissTournamentSchema),
  postApiSwissIdEdit: oc
    .route({
      method: 'POST',
      path: '/api/swiss/{id}/edit',
      tags: ['Tournaments (Swiss)'],
      summary: 'Update a Swiss tournament',
      description:
        'Update a Swiss tournament.\nBe mindful not to make important changes to ongoing tournaments.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      successDescription: 'The Swiss tournament was successfully updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(SwissTournamentSchema),
  postApiSwissIdScheduleNextRound: oc
    .route({
      method: 'POST',
      path: '/api/swiss/{id}/schedule-next-round',
      tags: ['Tournaments (Swiss)'],
      summary: 'Manually schedule the next round',
      description:
        'Manually schedule the next round date and time of a Swiss tournament.\nThis sets the `roundInterval` field to `99999999`, i.e. manual scheduling.\nAll further rounds will need to be manually scheduled, unless the `roundInterval` field is changed back to automatic scheduling.\n',
      successStatus: 204,
      successDescription: 'The Swiss tournament was successfully updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) })),
  postApiSwissIdJoin: oc
    .route({
      method: 'POST',
      path: '/api/swiss/{id}/join',
      tags: ['Tournaments (Swiss)'],
      summary: 'Join a Swiss tournament',
      description: 'Join a Swiss tournament, possibly with a password.\n',
      successDescription: 'The tournament was successfully joined.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema),
  postApiSwissIdWithdraw: oc
    .route({
      method: 'POST',
      path: '/api/swiss/{id}/withdraw',
      tags: ['Tournaments (Swiss)'],
      summary: 'Pause or leave a swiss tournament',
      description:
        "Leave a future Swiss tournament, or take a break on an ongoing Swiss tournament.\nIt's possible to join again later. Points are preserved.\n",
      successDescription: 'The tournament was successfully paused or left.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }))
    .output(OkSchema),
  postApiSwissIdTerminate: oc
    .route({
      method: 'POST',
      path: '/api/swiss/{id}/terminate',
      tags: ['Tournaments (Swiss)'],
      summary: 'Terminate a Swiss tournament',
      description: 'Terminate a Swiss tournament\n',
      successDescription: 'The Swiss tournament was successfully terminated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['W5FrxusN'] })) }))
    .output(OkSchema),
  getSwissIdTrf: oc
    .route({
      method: 'GET',
      path: '/swiss/{id}.trf',
      tags: ['Tournaments (Swiss)'],
      summary: 'Export TRF of a Swiss tournament',
      description:
        'Download a tournament in the Tournament Report File format, the FIDE standard.\nDocumentation: <https://www.fide.com/FIDE/handbook/C04Annex2_TRF16.pdf>\nExample: <https://lichess.org/swiss/j8rtJ5GL.trf>\n',
      successDescription: 'The TRF representation of a Swiss tournament.',
    })
    .input(v.object({ id: v.string() })),
  getApiSwissIdGames: oc
    .route({
      method: 'GET',
      path: '/api/swiss/{id}/games',
      tags: ['Tournaments (Swiss)'],
      summary: 'Export games of a Swiss tournament',
      description:
        'Download games of a swiss tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by chronological order.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      successDescription: 'The list of games of a Swiss tournament.',
    })
    .input(
      v.object({
        id: v.string(),
        player: v.optional(v.string()),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiSwissIdResults: oc
    .route({
      method: 'GET',
      path: '/api/swiss/{id}/results',
      tags: ['Tournaments (Swiss)'],
      summary: 'Get results of a swiss tournament',
      description:
        'Players of a swiss tournament, with their score and performance, sorted by rank (best first).\nPlayers are streamed as [ndjson](#description/streaming-with-nd-json).\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      successDescription: 'The results of a Swiss tournament.',
    })
    .input(
      v.object({
        id: v.string(),
        nb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    ),
  getApiTeamTeamIdSwiss: oc
    .route({
      method: 'GET',
      path: '/api/team/{teamId}/swiss',
      tags: ['Teams', 'Tournaments (Swiss)'],
      summary: 'Get team swiss tournaments',
      description:
        'Get all swiss tournaments of a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      successDescription: 'The list of Swiss tournaments of a team.',
    })
    .input(
      v.object({
        teamId: v.string(),
        max: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        status: v.optional(SwissStatusSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    ),
  getApiStudyStudyIdChapterIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/study/{studyId}/{chapterId}.pgn',
      tags: ['Studies'],
      summary: 'Export one study chapter',
      description:
        'Download one study chapter in PGN format.\nIf authenticated, then all public, unlisted, and private study chapters are read.\nIf not, only public (non-unlisted) study chapters are read.\n',
      successDescription: 'The chapter of the study.',
    })
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        variations: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        orientation: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiStudyStudyIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/study/{studyId}.pgn',
      tags: ['Studies'],
      summary: 'Export all chapters',
      description:
        'Download all chapters of a study in PGN format.\nIf authenticated, then all public, unlisted, and private study chapters are read.\nIf not, only public (non-unlisted) study chapters are read.\n',
      successDescription: 'The PGN representation of the study.',
    })
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        variations: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        orientation: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postApiStudy: oc
    .route({
      method: 'POST',
      path: '/api/study',
      tags: ['Studies'],
      summary: 'Create a new Study',
      description:
        'Create a [study](https://lichess.org/study), and a new empty chapter within it.\nYou can make up to 30 new studies per day.\n',
      successDescription: 'The Study has been successfully created.',
    })
    .output(v.partial(v.object({ id: v.string() }))),
  postApiStudyStudyIdImportPgn: oc
    .route({
      method: 'POST',
      path: '/api/study/{studyId}/import-pgn',
      tags: ['Studies'],
      summary: 'Import PGN into a study',
      description:
        'Imports arbitrary PGN into an existing [study](https://lichess.org/study). Creates a new chapter in the study.\nIf the PGN contains multiple games (separated by 2 or more newlines)\nthen multiple chapters will be created within the study.\nNote that a study can contain at most 64 chapters.\n',
      successDescription: 'The chapters that were created.',
    })
    .input(v.object({ studyId: v.string() }))
    .output(StudyImportPgnChaptersSchema),
  postApiStudyStudyIdChapterIdTags: oc
    .route({
      method: 'POST',
      path: '/api/study/{studyId}/{chapterId}/tags',
      tags: ['Studies'],
      summary: 'Update PGN tags of a study chapter',
      description:
        "Add, update and delete the PGN tags of a study.\nBy providing a list of PGN tags in the usual PGN format, you can:\n- Add new tags if the chapter doesn't have them yet\n- Update existing chapter tags\n- Delete existing chapter tags, by providing a tag with an empty value.\n\nThe chapter keeps the tags that you don't provide.\n",
      successStatus: 204,
      successDescription:
        'Tags updated successfully, if the chapter exists and you are authorized the update the study.',
    })
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
  postApiStudyStudyIdChapterIdMoves: oc
    .route({
      method: 'POST',
      path: '/api/study/{studyId}/{chapterId}/moves',
      tags: ['Studies'],
      summary: 'Update the moves of a study chapter',
      description: 'Replaces the moves tree of a study chapter.\nNo tags will be modified.\n',
      successStatus: 204,
      successDescription: 'Moves updated, as the chapter exists and you are allowed to edit it.',
    })
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
  getApiStudyByUsernameExportPgn: oc
    .route({
      method: 'GET',
      path: '/api/study/by/{username}/export.pgn',
      tags: ['Studies'],
      summary: 'Export all studies of a user',
      description:
        'Download all chapters of all studies of a user in PGN format.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\n',
      successDescription: 'The studies of the user.',
    })
    .input(
      v.object({
        username: v.string(),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        variations: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        orientation: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiStudyByUsername: oc
    .route({
      method: 'GET',
      path: '/api/study/by/{username}',
      tags: ['Studies'],
      summary: 'List studies of a user',
      description:
        'Get metadata (name and dates) of all studies of a user.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\nStudies are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      successDescription: 'The list of studies.',
    })
    .input(
      v.object({
        username: v.string(),
        topics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteApiStudyStudyIdChapterId: oc
    .route({
      method: 'DELETE',
      path: '/api/study/{studyId}/{chapterId}',
      tags: ['Studies'],
      summary: 'Delete a study chapter',
      description:
        'Delete a chapter of a study you own. This is definitive.\nA study must have at least one chapter; so if you delete the last chapter,\nan empty one will be automatically created to replace it.\n',
      successStatus: 204,
      successDescription: 'Chapter successfully deleted',
    })
    .input(
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
  getApiBroadcast: oc
    .route({
      method: 'GET',
      path: '/api/broadcast',
      tags: ['Broadcasts'],
      summary: 'Get official broadcasts',
      description:
        'Returns active (a round is scheduled or ongoing) official broadcasts sorted by tier. \nAfter that, returns finished broadcasts sorted by most recent sync time.\nBroadcasts are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      successDescription: 'The list of official broadcasts.',
    })
    .input(
      v.object({
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getApiBroadcastTop: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/top',
      tags: ['Broadcasts'],
      summary: 'Get paginated top broadcast previews',
      description:
        'The same data, in the same order, as can be seen on [https://lichess.org/broadcast](/broadcast).\n',
      successDescription: 'Paginated top broadcast previews.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(20),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(BroadcastTopSchema),
  getApiBroadcastByUsername: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/by/{username}',
      tags: ['Broadcasts'],
      summary: 'Get broadcasts created by a user',
      description:
        'Get all incoming, ongoing, and finished official broadcasts.\nThe broadcasts are sorted by created date, most recent first.\n\nIf you are authenticated as the user whose broadcasts you are requesting, you will also see your private and unlisted broadcasts.\n',
      successDescription: 'A paginated list of the broadcasts created by a user.',
    })
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    ),
  getApiBroadcastSearch: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/search',
      tags: ['Broadcasts'],
      summary: 'Search broadcasts',
      description: 'Search across recent official broadcasts.\n',
      successDescription: 'Paginated top broadcast previews.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(20),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
    ),
  postBroadcastNew: oc
    .route({
      method: 'POST',
      path: '/broadcast/new',
      tags: ['Broadcasts'],
      summary: 'Create a broadcast tournament',
      description:
        'Create a new broadcast tournament to relay external games.\nThis endpoint accepts the same form data as the [web form](https://lichess.org/broadcast/new).\n',
      successDescription: 'The broadcast tournament was successfully created.',
    })
    .output(BroadcastWithRoundsSchema),
  getApiBroadcastBroadcastTournamentId: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/{broadcastTournamentId}',
      tags: ['Broadcasts'],
      summary: 'Get a broadcast tournament',
      description: 'Get information about a broadcast tournament.\n',
      successDescription: 'The information about the broadcast tournament.',
    })
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastWithRoundsAndFullGroupSchema),
  getBroadcastBroadcastTournamentIdPlayers: oc
    .route({
      method: 'GET',
      path: '/broadcast/{broadcastTournamentId}/players',
      tags: ['Broadcasts'],
      summary: 'Get players of a broadcast',
      description: 'Get the list of players of a broadcast tournament, if available.\n',
      successDescription: 'The broadcast players',
    })
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(v.array(BroadcastPlayerEntrySchema)),
  getBroadcastBroadcastTournamentIdPlayersPlayerId: oc
    .route({
      method: 'GET',
      path: '/broadcast/{broadcastTournamentId}/players/{playerId}',
      tags: ['Broadcasts'],
      summary: 'Get a player of a broadcast',
      description:
        'Get the details of a specific player and their games from a broadcast tournament.\n',
      successDescription: 'The broadcast player',
    })
    .input(
      v.object({
        broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)),
        playerId: v.string(),
      }),
    )
    .output(BroadcastPlayerEntryWithFideAndGamesSchema),
  getBroadcastBroadcastTournamentIdTeamsStandings: oc
    .route({
      method: 'GET',
      path: '/broadcast/{broadcastTournamentId}/teams/standings',
      tags: ['Broadcasts'],
      summary: 'Get the team leaderboard of a broadcast',
      description: 'Get the team leaderboard of a broadcast tournament, if available.\n',
      successDescription: 'The team leaderboard',
    })
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(v.array(BroadcastTeamLeaderboardEntrySchema)),
  postBroadcastBroadcastTournamentIdEdit: oc
    .route({
      method: 'POST',
      path: '/broadcast/{broadcastTournamentId}/edit',
      tags: ['Broadcasts'],
      summary: 'Update your broadcast tournament',
      description:
        'Update information about a broadcast tournament that you created.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\n',
      successDescription: 'The broadcast tournament was successfully edited.',
    })
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(OkSchema),
  postBroadcastBroadcastTournamentIdNew: oc
    .route({
      method: 'POST',
      path: '/broadcast/{broadcastTournamentId}/new',
      tags: ['Broadcasts'],
      summary: 'Create a broadcast round',
      description:
        'Create a new broadcast round to relay external games.\nThis endpoint accepts the same form data as the web form.\n\nChoose one between `syncUrl`, `syncUrls`, `syncIds` and `syncUsers`, if it is missing, the broadcast needs to be fed by [pushing PGN to it](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push)\n',
      successDescription: 'The broadcast round was successfully created.',
    })
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastRoundNewSchema),
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/{broadcastTournamentSlug}/{broadcastRoundSlug}/{broadcastRoundId}',
      tags: ['Broadcasts'],
      summary: 'Get a broadcast round',
      description: 'Get information about a broadcast round.\n',
      successDescription: 'The information about the broadcast round.',
    })
    .input(
      v.object({
        broadcastTournamentSlug: v.string(),
        broadcastRoundSlug: v.string(),
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
      }),
    )
    .output(BroadcastRoundSchema),
  postBroadcastRoundBroadcastRoundIdEdit: oc
    .route({
      method: 'POST',
      path: '/broadcast/round/{broadcastRoundId}/edit',
      tags: ['Broadcasts'],
      summary: 'Update a broadcast round',
      description:
        'Update information about a broadcast round.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\nFor instance, if you omit `startDate`, then any pre-existing start date will be removed.\n',
      successDescription: 'The broadcast round was successfully edited.',
    })
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        patch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(BroadcastRoundSchema),
  postApiBroadcastRoundBroadcastRoundIdReset: oc
    .route({
      method: 'POST',
      path: '/api/broadcast/round/{broadcastRoundId}/reset',
      tags: ['Broadcasts'],
      summary: 'Reset a broadcast round',
      description: 'Remove any games from the broadcast round and reset it to its initial state.\n',
      successDescription: 'The broadcast round was successfully reset.',
    })
    .input(v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(OkSchema),
  postApiBroadcastRoundBroadcastRoundIdPush: oc
    .route({
      method: 'POST',
      path: '/api/broadcast/round/{broadcastRoundId}/push',
      tags: ['Broadcasts'],
      summary: 'Push PGN to a broadcast round',
      description: 'Update a broadcast with new PGN.\nOnly for broadcasts without a source URL.\n',
      successDescription: 'The broadcast was successfully updated.',
    })
    .input(v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastPgnPushSchema),
  getApiStreamBroadcastRoundBroadcastRoundIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/stream/broadcast/round/{broadcastRoundId}.pgn',
      tags: ['Broadcasts'],
      summary: 'Stream an ongoing broadcast round as PGN',
      description:
        'This streaming endpoint first sends all games of a broadcast round in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the round.\nThis is the best way to get updates about an ongoing round. Streaming means no polling,\nand no pollings means no latency, and minimum impact on the server.\n',
      successDescription:
        'The PGN representation of the round games, then the PGNs of games as they are updated.',
    })
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getApiStreamBroadcastTourBroadcastTourIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/stream/broadcast/tour/{broadcastTourId}.pgn',
      tags: ['Broadcasts'],
      summary: 'Stream ongoing broadcast rounds of a tournament as PGN',
      description:
        'For a given broadcast tournament ([example](https://lichess.org/broadcast/sparkassen-chess-trophy-2026-open-a/jfEpUuzg)),\nselects all the ongoing and recently finished rounds, and sends all games of these rounds in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the rounds.\nThis is the best way to get updates about an ongoing broadcast tournament across all its rounds.\nTo stream a single round, use [this endpoint instead](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn).\n',
      successDescription:
        'The PGN representation of the rounds games, then the PGNs of games as they are updated.',
    })
    .input(
      v.object({
        broadcastTourId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getApiStreamBroadcastGroupBroadcastGroupIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/stream/broadcast/group/{broadcastGroupId}.pgn',
      tags: ['Broadcasts'],
      summary: 'Stream ongoing broadcast rounds of a group as PGN',
      description:
        'For a given broadcast group ([example](https://lichess.org/broadcast/fide-world-cadets-cup-2026/albQx5zq)),\nselects all the ongoing and recently finished rounds, and sends all games of these rounds in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the rounds.\nThis is the best way to get updates about an ongoing broadcast with multiple concurrent rounds.\nTo stream a single round, use [this endpoint instead](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn).\n',
      successDescription:
        'The PGN representation of the rounds games, then the PGNs of games as they are updated.',
    })
    .input(
      v.object({
        broadcastGroupId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getApiBroadcastRoundBroadcastRoundIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/round/{broadcastRoundId}.pgn',
      tags: ['Broadcasts'],
      summary: 'Export one round as PGN',
      description:
        'Download all games of a single round of a broadcast tournament in PGN format.\nYou *could* poll this endpoint to get updates about a tournament, but it would be slow,\nand very inefficient.\nInstead, consider [streaming the round](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn) to get\na new PGN every time a game is updated, in real-time.\n',
      successDescription: 'The PGN representation of the round.',
    })
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getApiBroadcastBroadcastTournamentIdPgn: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/{broadcastTournamentId}.pgn',
      tags: ['Broadcasts'],
      summary: 'Export all rounds as PGN',
      description:
        'Download all games of all rounds of a broadcast in PGN format.\nIf a `study:read` [OAuth token](#tag/OAuth) is provided,\nthe private rounds where the user is a contributor will be available.\nYou may want to [download only the games of a single round](#tag/broadcasts/GET/api/broadcast/round/{broadcastRoundId}.pgn) instead.\n\nTo get real-time updates about an ongoing tournament, please use the \n[round PGN stream](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn) or\n[tournament PGN stream](#tag/broadcasts/GET/api/stream/broadcast/tournament/{broadcastTournamentId}.pgn) or\n[group PGN stream](#tag/broadcasts/GET/api/stream/broadcast/group/{broadcastGroupId}.pgn) endpoints instead.\n',
      successDescription: 'The PGN representation of the broadcast.',
    })
    .input(
      v.object({
        broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        comments: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getApiBroadcastMyRounds: oc
    .route({
      method: 'GET',
      path: '/api/broadcast/my-rounds',
      tags: ['Broadcasts'],
      summary: 'Get your broadcast rounds',
      description:
        "Stream all broadcast rounds you are a member of.\nAlso includes broadcasts rounds you did not create, but were invited to.\nAlso includes broadcasts rounds where you're a non-writing member. See the `writeable` flag in the response.\nRounds are ordered by rank, which is roughly chronological, most recent first, slightly pondered with popularity.\n",
      successDescription:
        'The broadcast rounds with their tournament and a `study.writeable` flag.',
    })
    .input(
      v.object({
        nb: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
      }),
    ),
  getApiFidePlayerPlayerId: oc
    .route({
      method: 'GET',
      path: '/api/fide/player/{playerId}',
      tags: ['FIDE'],
      summary: 'Get a FIDE player',
      description: 'Get information about a FIDE player.\n',
      successDescription: 'The information about the FIDE player.',
    })
    .input(
      v.object({
        playerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FIDEPlayerSchema),
  getApiFidePlayerPlayerIdRatings: oc
    .route({
      method: 'GET',
      path: '/api/fide/player/{playerId}/ratings',
      tags: ['FIDE'],
      summary: 'Get ratings history of a FIDE player',
      description: 'Historical standard, rapid and blitz ratings of a FIDE player\n',
      successDescription: 'The rating histories',
    })
    .input(
      v.object({
        playerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FIDEPlayerRatingsSchema),
  getApiFidePlayer: oc
    .route({
      method: 'GET',
      path: '/api/fide/player',
      tags: ['FIDE'],
      summary: 'Search FIDE players',
      description: 'List of FIDE players search results for a query.\n',
      successDescription: 'The list of FIDE players.',
    })
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['Erigaisi Arjun'] })) }))
    .output(v.array(FIDEPlayerSchema)),
  getApiSimul: oc
    .route({
      method: 'GET',
      path: '/api/simul',
      tags: ['Simuls'],
      summary: 'Get current simuls',
      description:
        'Get recently created, started, finished, simuls.\nCreated and finished simul lists are not exhaustives, only those with\nstrong enough host will be listed, the same filter is used to display simuls on https://lichess.org/simul.\nWhen [authenticated with OAuth2](#description/authentication), the pending list will be populated with your created, but unstarted simuls.\n',
      successDescription: 'The list of simuls.',
    })
    .output(
      v.partial(
        v.object({
          pending: v.array(SimulSchema),
          created: v.array(SimulSchema),
          started: v.array(SimulSchema),
          finished: v.array(SimulSchema),
        }),
      ),
    ),
  getApiTeamTeamId: oc
    .route({
      method: 'GET',
      path: '/api/team/{teamId}',
      tags: ['Teams'],
      summary: 'Get a single team',
      description: 'Public info about a team. Includes the list of publicly visible leaders.',
      successDescription: 'The information about the team.',
    })
    .input(v.object({ teamId: v.string() }))
    .output(TeamSchema),
  getApiTeamAll: oc
    .route({
      method: 'GET',
      path: '/api/team/all',
      tags: ['Teams'],
      summary: 'Get popular teams',
      description: 'Paginator of the most popular teams.\n',
      successDescription: 'A paginated list of the most popular teams.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(TeamPaginatorJsonSchema),
  getApiTeamOfUsername: oc
    .route({
      method: 'GET',
      path: '/api/team/of/{username}',
      tags: ['Teams'],
      summary: 'Teams of a player',
      description:
        'All the teams a player is a member of.\nTeams that hide their player list are only included if you also belong to the team.\n',
      successDescription: 'The list of teams the player is a member of.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(v.array(TeamSchema)),
  getApiTeamSearch: oc
    .route({
      method: 'GET',
      path: '/api/team/search',
      tags: ['Teams'],
      summary: 'Search teams',
      description: 'Paginator of team search results for a keyword.\n',
      successDescription: 'The paginated list of teams.',
    })
    .input(
      v.object({
        text: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coders'] }))),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(TeamPaginatorJsonSchema),
  getApiTeamTeamIdUsers: oc
    .route({
      method: 'GET',
      path: '/api/team/{teamId}/users',
      tags: ['Teams'],
      summary: 'Get members of a team',
      description:
        'Members are sorted by reverse chronological order of joining the team (most recent first).\nOAuth is only required if the list of members is private.\nUp to 5,000 users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      successDescription: 'The list of users in the team.',
    })
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        full: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiTeamTeamIdArena: oc
    .route({
      method: 'GET',
      path: '/api/team/{teamId}/arena',
      tags: ['Teams', 'Tournaments (Arena)'],
      summary: 'Get team Arena tournaments',
      description:
        'Get all Arena tournaments relevant to a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      successDescription: 'The list of Arena tournaments of a team.',
    })
    .input(
      v.object({
        teamId: v.string(),
        max: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        status: v.optional(ArenaStatusNameSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    ),
  postTeamTeamIdJoin: oc
    .route({
      method: 'POST',
      path: '/team/{teamId}/join',
      tags: ['Teams'],
      summary: 'Join a team',
      description:
        'Join a team.\nIf the team requires a password but the `password` field is incorrect,\nthen the call fails with `403 Forbidden`.\nSimilarly, if the team join policy requires a confirmation but the\n`message` parameter is not given, then the call fails with\n`403 Forbidden`.\n',
      successDescription: 'The request to join a team was successfully sent.',
    })
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema),
  postTeamTeamIdQuit: oc
    .route({
      method: 'POST',
      path: '/team/{teamId}/quit',
      tags: ['Teams'],
      summary: 'Leave a team',
      description: 'Leave a team.\n- <https://lichess.org/team>\n',
      successDescription: 'The logged in user has successfully left the team.',
    })
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema),
  getApiTeamTeamIdRequests: oc
    .route({
      method: 'GET',
      path: '/api/team/{teamId}/requests',
      tags: ['Teams'],
      summary: 'Get join requests',
      description: 'Get pending join requests of your team',
      successDescription: 'The list of pending join requests on your team',
    })
    .input(
      v.object({
        teamId: v.string(),
        declined: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(TeamRequestWithUserSchema)),
  postApiTeamTeamIdRequestUserIdAccept: oc
    .route({
      method: 'POST',
      path: '/api/team/{teamId}/request/{userId}/accept',
      tags: ['Teams'],
      summary: 'Accept join request',
      description: "Accept someone's request to join your team",
      successDescription: 'The member has been added to the team.',
    })
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema),
  postApiTeamTeamIdRequestUserIdDecline: oc
    .route({
      method: 'POST',
      path: '/api/team/{teamId}/request/{userId}/decline',
      tags: ['Teams'],
      summary: 'Decline join request',
      description: "Decline someone's request to join your team",
      successDescription: 'The join request has been declined and is no longer pending.',
    })
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema),
  postApiTeamTeamIdKickUserId: oc
    .route({
      method: 'POST',
      path: '/api/team/{teamId}/kick/{userId}',
      tags: ['Teams'],
      summary: 'Kick a user from your team',
      description: 'Kick a member out of one of your teams.\n- <https://lichess.org/team>\n',
      successDescription: 'The member has been kicked from the team.',
    })
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    )
    .output(OkSchema),
  getTeamUpdates: oc
    .route({
      method: 'GET',
      path: '/team/updates',
      tags: ['Teams'],
      summary: 'Get updates from your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of teams you have joined.\n',
      successDescription: 'A paginated list of team updates',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(TeamUpdatesSchema),
  getTeamUpdatesTeamId: oc
    .route({
      method: 'GET',
      path: '/team/updates/{teamId}',
      tags: ['Teams'],
      summary: 'Get updates from one of your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of a team you have joined.\n',
      successDescription: 'A paginated list of team updates',
    })
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(TeamUpdatesOfTeamSchema),
  postTeamTeamIdPmAll: oc
    .route({
      method: 'POST',
      path: '/team/{teamId}/pm-all',
      tags: ['Teams'],
      summary: 'Send a team update',
      description:
        'Send a team update to all members of a team.\nYou must be a team leader with the "Updates" permission.\n',
      successDescription: 'The update has been posted successfully.',
    })
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema),
  getApiStreamerLive: oc
    .route({
      method: 'GET',
      path: '/api/streamer/live',
      tags: ['Users'],
      summary: 'Get live streamers',
      description:
        'Get basic info about currently streaming users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\n',
      successDescription: 'The list of live streamers and their respective information.',
    })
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
    ),
  getApiCrosstableUser1User2: oc
    .route({
      method: 'GET',
      path: '/api/crosstable/{user1}/{user2}',
      tags: ['Users'],
      summary: 'Get crosstable',
      description:
        'Get total number of games, and current score, of any two users.\nIf the `matchup` flag is provided, and the users are currently playing, also gets the current match game number and scores.\n',
      successDescription: 'The crosstable of the two users.',
    })
    .input(
      v.object({
        user1: v.string(),
        user2: v.string(),
        matchup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CrosstableSchema),
  getApiPlayerAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/player/autocomplete',
      tags: ['Users'],
      summary: 'Autocomplete usernames',
      description: 'Provides autocompletion options for an incomplete username.\n',
      successDescription: 'An array of players which usernames start with the provided term.',
    })
    .input(
      v.object({
        term: v.pipe(v.string(), v.minCodePoints(4)),
        exists: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        object: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        names: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        friend: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        team: v.optional(v.string()),
        tour: v.optional(v.string()),
        swiss: v.optional(v.string()),
        teacher: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.array(v.string()),
        v.partial(v.object({ result: v.array(LightUserOnlineSchema) })),
      ]),
    ),
  getApiUserUsernameNote: oc
    .route({
      method: 'GET',
      path: '/api/user/{username}/note',
      tags: ['Users'],
      summary: 'Get notes for a user',
      description: 'Get the private notes that you have added for a user.\n',
      successDescription: 'The list of notes you have added for this user',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(v.array(UserNoteSchema)),
  postApiUserUsernameNote: oc
    .route({
      method: 'POST',
      path: '/api/user/{username}/note',
      tags: ['Users'],
      summary: 'Add a note for a user',
      description: 'Add a private note available only to you about this account.\n',
      successDescription: 'The note was successfully added.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema),
  getApiRelFollowing: oc.route({
    method: 'GET',
    path: '/api/rel/following',
    tags: ['Relations'],
    summary: 'Get users followed by the logged in user',
    description: 'Users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
    successDescription: 'The list of users followed by a user.',
  }),
  postApiRelFollowUsername: oc
    .route({
      method: 'POST',
      path: '/api/rel/follow/{username}',
      tags: ['Relations'],
      summary: 'Follow a player',
      description: 'Follow a player, adding them to your list of Lichess friends.\n',
      successDescription: 'The player was successfully added.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema),
  postApiRelUnfollowUsername: oc
    .route({
      method: 'POST',
      path: '/api/rel/unfollow/{username}',
      tags: ['Relations'],
      summary: 'Unfollow a player',
      description: 'Unfollow a player, removing them from your list of Lichess friends.\n',
      successDescription: 'The player was successfully removed.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema),
  postApiRelBlockUsername: oc
    .route({
      method: 'POST',
      path: '/api/rel/block/{username}',
      tags: ['Relations'],
      summary: 'Block a player',
      description: 'Block a player, adding them to your list of blocked Lichess users.\n',
      successDescription: 'The player was successfully added.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema),
  postApiRelUnblockUsername: oc
    .route({
      method: 'POST',
      path: '/api/rel/unblock/{username}',
      tags: ['Relations'],
      summary: 'Unblock a player',
      description: 'Unblock a player, removing them from your list of blocked Lichess users.\n',
      successDescription: 'The player was successfully removed.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }))
    .output(OkSchema),
  getApiStreamEvent: oc.route({
    method: 'GET',
    path: '/api/stream/event',
    tags: ['Board', 'Bot'],
    summary: 'Stream incoming events',
    description:
      'Stream the events reaching a lichess user in real time as [ndjson](#description/streaming-with-nd-json).\n\nAn empty line is sent every 7 seconds for keep alive purposes.\n\nEach non-empty line is a JSON object containing a `type` field. Possible values are:\n- `gameStart` Start of a game\n- `gameFinish` Completion of a game\n- `challenge` A player sends you a challenge or you challenge someone\n- `challengeCanceled` A player cancels their challenge to you\n- `challengeDeclined` The opponent declines your challenge\n\nWhen the stream opens, all current challenges and games are sent.\n\nOnly one global event stream can be active at a time. When the stream opens, the previous one with the same access token is closed.\n',
    successDescription: 'The stream of events reaching the logged in user.',
  }),
  postApiBoardSeek: oc
    .route({
      method: 'POST',
      path: '/api/board/seek',
      tags: ['Board'],
      summary: 'Create a seek',
      description:
        "Create a public seek, to start a game with a random player.\n\n### Real-time seek\n\nSpecify the `time` and `increment` clock values.\nThe response is streamed but doesn't contain any information.\n\n**Keep the connection open to keep the seek active**.\n\nIf the client closes the connection, the seek is canceled. This way, if the client terminates, the user won't be paired in a game they wouldn't play.\nWhen the seek is accepted, or expires, the server closes the connection.\n\n**Make sure to also have an [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) open**, to be notified when a game starts.\nWe recommend opening the [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) first, then the seek stream. This way,\nyou won't miss the game event if the seek is accepted immediately.\n\n### Correspondence seek\n\nSpecify the `days` per turn value.\nThe response is not streamed, it immediately completes with the seek ID. The seek remains active on the server until it is joined by someone.\n",
      successDescription: 'The seek was successfully created.',
    })
    .output(
      v.pipe(
        v.object({ id: v.string() }),
        v.description('Only happens when doing a correspondence seek.'),
      ),
    ),
  getApiBoardGameStreamGameId: oc
    .route({
      method: 'GET',
      path: '/api/board/game/stream/{gameId}',
      tags: ['Board'],
      summary: 'Stream Board game state',
      description:
        'Stream the state of a game being played with the Board API, as [ndjson](#description/streaming-with-nd-json).\n\nUse this endpoint to get updates about the game in real-time, with a single request.\n\nEach line is a JSON object containing a `type` field. Possible values are:\n  - `gameFull` Full game data. All values are immutable, except for the `state` field.\n  - `gameState` Current state of the game. Immutable values not included. Sent when a move is played, a draw is offered, or when the game ends.\n  - `chatLine` Chat message sent by a user in the `room` "player" or "spectator".\n  - `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\n\nThe first line is always of type `gameFull`.\n\nThe server closes the stream when the game ends, or if the game has already ended.\n',
      successDescription: 'The stream of the game.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) })),
  postApiBoardGameGameIdMoveMove: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/move/{move}',
      tags: ['Board'],
      summary: 'Make a Board move',
      description:
        'Make a move in a game being played with the Board API.\nThe move can also contain a draw offer/agreement.\n',
      successDescription: 'The move was successfully made.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
        offeringDraw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OkSchema),
  getApiBoardGameGameIdChat: oc
    .route({
      method: 'GET',
      path: '/api/board/game/{gameId}/chat',
      tags: ['Board'],
      summary: 'Fetch the player chat',
      description:
        'Get the messages posted in the private game chat, i.e. the chat between the 2 players of the game.\n\nGames can also have a public spectator chat.\n',
      successDescription: 'The messages posted in the chat.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(PlayerGameChatSchema),
  postApiBoardGameGameIdChat: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/chat',
      tags: ['Board'],
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Board API.\n',
      successDescription: 'The message was successfully posted in the chat.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBoardGameGameIdAbort: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/abort',
      tags: ['Board'],
      summary: 'Abort a game',
      description: 'Abort a game being played with the Board API.\n',
      successDescription: 'The game successfully aborted.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBoardGameGameIdResign: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/resign',
      tags: ['Board'],
      summary: 'Resign a game',
      description: 'Resign a game being played with the Board API.\n',
      successDescription: 'The game was successfully resigned.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBoardGameGameIdDrawAccept: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/draw/{accept}',
      tags: ['Board'],
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      successDescription: 'The draw offer was successfully sent.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    )
    .output(OkSchema),
  postApiBoardGameGameIdTakebackAccept: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/takeback/{accept}',
      tags: ['Board'],
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      successDescription: 'The takeback offer was successfully sent.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    )
    .output(OkSchema),
  postApiBoardGameGameIdClaimVictory: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/claim-victory',
      tags: ['Board'],
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      successDescription: 'The victory was successfully claimed.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBoardGameGameIdClaimDraw: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/claim-draw',
      tags: ['Board'],
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      successDescription: 'The draw was successfully claimed.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBoardGameGameIdBerserk: oc
    .route({
      method: 'POST',
      path: '/api/board/game/{gameId}/berserk',
      tags: ['Board'],
      summary: 'Berserk a tournament game',
      description:
        'Go berserk on an arena tournament game. Halves the clock time, grants an extra point upon winning.\nOnly available in arena tournaments that allow berserk, and before each player has made a move.\n',
      successDescription: 'The player successfully went berserk.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  getApiBotOnline: oc
    .route({
      method: 'GET',
      path: '/api/bot/online',
      tags: ['Bot'],
      summary: 'Get online bots',
      description:
        'Stream the [online bot users](https://lichess.org/player/bots), as [ndjson](#description/streaming-with-nd-json).',
      successDescription: 'The list of online bot users',
    })
    .input(
      v.object({
        nb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 512 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(512),
              ),
              '100',
            ),
            v.metadata({ examples: [20], default: 100 }),
          ),
        ),
      }),
    ),
  postApiBotAccountUpgrade: oc
    .route({
      method: 'POST',
      path: '/api/bot/account/upgrade',
      tags: ['Bot'],
      summary: 'Upgrade to Bot account',
      description:
        'Upgrade a lichess player account into a Bot account. Only Bot accounts can use the Bot API.\nThe account **cannot have played any game** before becoming a Bot account. The upgrade is **irreversible**. The account will only be able to play as a Bot.\nTo upgrade an account to Bot, use the [official lichess-bot client](https://github.com/lichess-bot-devs/lichess-bot), or follow these steps:\n- Create an [API access token](https://lichess.org/account/oauth/token/create?scopes[]=bot:play) with "Play bot moves" permission.\n- `curl -d \'\' https://lichess.org/api/bot/account/upgrade -H "Authorization: Bearer <yourTokenHere>"`\nTo know if an account has already been upgraded, use the [Get my profile API](#tag/account/GET/api/account):\nthe `title` field should be set to `BOT`.\n',
      successDescription: 'The bot account was successfully upgraded.',
    })
    .output(OkSchema),
  getApiBotGameStreamGameId: oc
    .route({
      method: 'GET',
      path: '/api/bot/game/stream/{gameId}',
      tags: ['Bot'],
      summary: 'Stream Bot game state',
      description:
        'Stream the state of a game being played with the Bot API, as [ndjson](#description/streaming-with-nd-json).\nUse this endpoint to get updates about the game in real-time, with a single request.\nEach line is a JSON object containing a `type` field. Possible values are:\n- `gameFull` Full game data. All values are immutable, except for the `state` field.\n- `gameState` Current state of the game. Immutable values not included.\n- `chatLine` Chat message sent by a user (or the bot itself) in the `room` "player" or "spectator".\n- `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\nThe first line is always of type `gameFull`.\n',
      successDescription: 'The stream of the bot game.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) })),
  postApiBotGameGameIdMoveMove: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/move/{move}',
      tags: ['Bot'],
      summary: 'Make a Bot move',
      description:
        'Make a move in a game being played with the Bot API.\nThe move can also contain a draw offer/agreement.\n',
      successDescription: 'The bot move was successfully made.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
        offeringDraw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OkSchema),
  getApiBotGameGameIdChat: oc
    .route({
      method: 'GET',
      path: '/api/bot/game/{gameId}/chat',
      tags: ['Bot'],
      summary: 'Fetch the game chat',
      description: 'Get the messages posted in the game chat\n',
      successDescription: 'The messages posted in the chat.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(PlayerGameChatSchema),
  postApiBotGameGameIdChat: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/chat',
      tags: ['Bot'],
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Bot API.\n',
      successDescription: 'The message was successfully posted in chat.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBotGameGameIdAbort: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/abort',
      tags: ['Bot'],
      summary: 'Abort a game',
      description: 'Abort a game being played with the Bot API.\n',
      successDescription: 'The game was successfully aborted.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBotGameGameIdResign: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/resign',
      tags: ['Bot'],
      summary: 'Resign a game',
      description: 'Resign a game being played with the Bot API.\n',
      successDescription: 'The game was successfully resigned from.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBotGameGameIdDrawAccept: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/draw/{accept}',
      tags: ['Bot'],
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers with the Bot API.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      successDescription: 'The draw offer was successfully sent.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    )
    .output(OkSchema),
  postApiBotGameGameIdTakebackAccept: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/takeback/{accept}',
      tags: ['Bot'],
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks with the Bot API.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      successDescription: 'The takeback offer was successfully sent.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    )
    .output(OkSchema),
  postApiBotGameGameIdClaimVictory: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/claim-victory',
      tags: ['Bot'],
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      successDescription: 'The victory was successfully claimed.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiBotGameGameIdClaimDraw: oc
    .route({
      method: 'POST',
      path: '/api/bot/game/{gameId}/claim-draw',
      tags: ['Bot'],
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      successDescription: 'The draw was successfully claimed.',
    })
    .input(v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  getApiChallenge: oc
    .route({
      method: 'GET',
      path: '/api/challenge',
      tags: ['Challenges'],
      summary: 'List your challenges',
      description: 'Get a list of challenges created by or targeted at you.\n',
      successDescription: 'The list of challenges created by or targeted at the logged in user.',
    })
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
    ),
  postApiChallengeUsername: oc
    .route({
      method: 'POST',
      path: '/api/challenge/{username}',
      tags: ['Challenges'],
      summary: 'Create a challenge',
      description:
        'Challenge someone to play. The targeted player can choose to accept or decline.\nIf the challenge is accepted, you will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId})\nthat a new game has started. The game ID will be the same as the challenge ID.\nChallenges for realtime games (not correspondence) expire after 20s if not accepted.\nTo prevent that, use the `keepAliveStream` flag described below.\n',
      successDescription: 'The challenge was successfully created.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['LeelaChess'] })) }))
    .output(ChallengeJsonSchema),
  getApiChallengeChallengeIdShow: oc
    .route({
      method: 'GET',
      path: '/api/challenge/{challengeId}/show',
      tags: ['Challenges'],
      summary: 'Show one challenge',
      description:
        'Get details about a challenge, even if it has been recently accepted, canceled or declined.\n',
      successDescription: 'The challenge for that ID.',
    })
    .input(v.object({ challengeId: v.string() }))
    .output(ChallengeJsonSchema),
  postApiChallengeChallengeIdAccept: oc
    .route({
      method: 'POST',
      path: '/api/challenge/{challengeId}/accept',
      tags: ['Challenges'],
      summary: 'Accept a challenge',
      description:
        'Accept an incoming challenge.\nYou should receive a `gameStart` event on the [incoming events stream](#tag/board/GET/api/board/game/stream/{gameId}).\n',
      successDescription: 'The challenge was successfully accepted.',
    })
    .input(
      v.object({
        challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    )
    .output(OkSchema),
  postApiChallengeChallengeIdDecline: oc
    .route({
      method: 'POST',
      path: '/api/challenge/{challengeId}/decline',
      tags: ['Challenges'],
      summary: 'Decline a challenge',
      description: 'Decline an incoming challenge.\n',
      successDescription: 'The challenge was successfully declined.',
    })
    .input(v.object({ challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }))
    .output(OkSchema),
  postApiChallengeChallengeIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/challenge/{challengeId}/cancel',
      tags: ['Challenges'],
      summary: 'Cancel a challenge',
      description:
        'Cancel a challenge you sent, or aborts the game if the challenge was accepted, but the game was not yet played.\nNote that the ID of a game is the same as the ID of the challenge that created it.\nWorks for user challenges and open challenges alike.\n',
      successDescription: 'The challenge was successfully cancelled.',
    })
    .input(
      v.object({
        challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        opponentToken: v.optional(v.string()),
      }),
    )
    .output(OkSchema),
  postApiChallengeAi: oc
    .route({
      method: 'POST',
      path: '/api/challenge/ai',
      tags: ['Challenges'],
      summary: 'Challenge the AI',
      description:
        'Start a game with Lichess AI.\nYou will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId}) that a new game has started.\n',
      successStatus: 201,
      successDescription: 'The game with Lichess AI was successfully started.',
    })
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
    ),
  postApiChallengeOpen: oc
    .route({
      method: 'POST',
      path: '/api/challenge/open',
      tags: ['Challenges'],
      summary: 'Open-ended challenge',
      description:
        'Create a challenge that any 2 players can join.\nShare the URL of the challenge. the first 2 players to click it will be paired for a game.\nThe response body also contains `whiteUrl` and `blackUrl`.\nYou can control which color each player gets by giving them these URLs,\ninstead of the main challenge URL.\nOpen challenges expire after 24h.\nIf the challenge creation is [authenticated with OAuth2](#description/authentication),\nthen you can use the [challenge cancel endpoint](#tag/challenges/POST/api/challenge/{challengeId}/cancel) to cancel it.\nTo directly pair 2 known players, use [this endpoint](#tag/bulk-pairings/GET/api/bulk-pairing) instead.\n',
      successDescription: 'The challenge was successfully created.',
    })
    .output(ChallengeOpenJsonSchema),
  postApiChallengeGameIdStartClocks: oc
    .route({
      method: 'POST',
      path: '/api/challenge/{gameId}/start-clocks',
      tags: ['Challenges'],
      summary: 'Start clocks of a game',
      description:
        'Start the clocks of a game immediately, even if a player has not yet made a move.\nRequires the OAuth tokens of both players with `challenge:write` scope.\nIf the clocks have already started, the call will have no effect.\n\nFor AI games with only one player, omit the `token2` parameter.\n',
      successDescription: 'The clock of a game was successfully started.',
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.description('ID of the game')),
        token1: v.string(),
        token2: v.optional(v.string()),
      }),
    )
    .output(OkSchema),
  getApiBulkPairing: oc
    .route({
      method: 'GET',
      path: '/api/bulk-pairing',
      tags: ['Bulk pairings'],
      summary: 'View your bulk pairings',
      description: 'Get a list of bulk pairings you created.\n',
      successDescription: 'The list of bulk pairing the logged in user created.',
    })
    .output(v.object({ bulks: v.array(BulkPairingSchema) })),
  postApiBulkPairing: oc
    .route({
      method: 'POST',
      path: '/api/bulk-pairing',
      tags: ['Bulk pairings'],
      summary: 'Create a bulk pairing',
      description:
        'Schedule many games at once, up to 24h in advance.\nOAuth tokens are required for all paired players, with the `challenge:write` scope.\nYou can schedule up to 500 games every 10 minutes. [Contact us](mailto:contact@lichess.org) if you need higher limits.\nIf games have a real-time clock, each player must have only one pairing.\nFor correspondence games, players can have multiple pairings within the same bulk.\n\n**The entire bulk is rejected if:**\n  - a token is missing\n  - a token is present more than once (except in correspondence)\n  - a token lacks the `challenge:write` scope\n  - a player account is closed\n  - a player is paired more than once (except in correspondence)\n  - a bulk is already scheduled to start at the same time with the same player\n  - you have 20 scheduled bulks\n  - you have 1000 scheduled games\n\nPartial bulks are never created. Either it all fails, or it all succeeds.\nWhen it fails, it does so with an error message explaining the issue.\nFailed bulks are not counted in the rate limiting, they are free.\nFix the issues, manually or programmatically, then retry to schedule the bulk.\nA successful bulk creation returns a JSON bulk document. Its ID can be used for further operations.\n',
      successDescription: 'The bulk pairing has been successfully created.',
    })
    .output(BulkPairingSchema),
  postApiBulkPairingIdStartClocks: oc
    .route({
      method: 'POST',
      path: '/api/bulk-pairing/{id}/start-clocks',
      tags: ['Bulk pairings'],
      summary: 'Manually start clocks',
      description:
        'Immediately start all clocks of the games of a bulk pairing.\nThis overrides the `startClocksAt` value of an existing bulk pairing.\nIf the games have not yet been created (`bulk.pairAt` is in the future), then this does nothing.\nIf the clocks have already started (`bulk.startClocksAt` is in the past), then this does nothing.\n',
      successDescription: 'The clocks of the games of a bulk pairing were successfully started.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(OkSchema),
  getApiBulkPairingId: oc
    .route({
      method: 'GET',
      path: '/api/bulk-pairing/{id}',
      tags: ['Bulk pairings'],
      summary: 'Show a bulk pairing',
      description: 'Get a single bulk pairing by its ID.\n',
      successDescription: 'The bulk pairing.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(BulkPairingSchema),
  deleteApiBulkPairingId: oc
    .route({
      method: 'DELETE',
      path: '/api/bulk-pairing/{id}',
      tags: ['Bulk pairings'],
      summary: 'Cancel a bulk pairing',
      description:
        'Cancel and delete a bulk pairing that is scheduled in the future.\nIf the games have already been created, then this does nothing.\nCanceling a bulk pairing does not refund the rate limit cost of that bulk pairing.\n',
      successDescription: 'The bulk pairing was successfully deleted.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    )
    .output(OkSchema),
  getApiBulkPairingIdGames: oc
    .route({
      method: 'GET',
      path: '/api/bulk-pairing/{id}/games',
      tags: ['Bulk pairings'],
      summary: 'Export games of a bulk pairing',
      description:
        'Download games of a bulk in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      successDescription: 'The representation of the games.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
        moves: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        pgnInJson: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clocks: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        evals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accuracy: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        opening: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        division: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        literate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postApiRoundGameIdAddTimeSeconds: oc
    .route({
      method: 'POST',
      path: '/api/round/{gameId}/add-time/{seconds}',
      tags: ['Challenges'],
      summary: 'Add time to the opponent clock',
      description:
        "Add seconds to the opponent's clock. Can be used to create games with time odds.\n",
      successDescription: "Time was successfully added to the opponent's clock.",
    })
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.description('ID of the game')),
        seconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 60 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(60),
        ),
      }),
    )
    .output(OkSchema),
  postApiTokenAdminChallenge: oc
    .route({
      method: 'POST',
      path: '/api/token/admin-challenge',
      tags: ['Challenges'],
      summary: 'Admin challenge tokens',
      description:
        '**This endpoint can only be used by Lichess administrators. It will not work if you do not have the appropriate permissions.** Tournament organizers should instead use [OAuth](#tag/OAuth) to obtain `challenge:write` tokens from users in order to perform bulk pairing.*\nCreate and obtain `challenge:write` tokens for multiple users.\nIf a similar token already exists for a user, it is reused. This endpoint is idempotent.\n',
      successDescription: 'The `challenge:write` tokens of each user',
    })
    .output(v.record(v.string(), v.string())),
  postInboxUsername: oc
    .route({
      method: 'POST',
      path: '/inbox/{username}',
      tags: ['Messaging'],
      summary: 'Send a private message',
      description: 'Send a private message to another player.\n',
      successDescription: 'The private message has been successfully sent.',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['someplayer'] })) }))
    .output(OkSchema),
  getApiCloudEval: oc
    .route({
      method: 'GET',
      path: '/api/cloud-eval',
      tags: ['Analysis'],
      summary: 'Get cloud evaluation of a position.',
      description:
        'Get the cached evaluation of a position, if available.\nOpening positions have more chances of being available. There are about 320 million positions in the database.\nUp to 5 variations may be available. Variants are supported.\nUse this endpoint to fetch a few positions here and there.\nIf you want to download a lot of positions, [get the full list](https://database.lichess.org/#evals) from our exported database.\n',
      successDescription: 'The evaluation of the position.',
    })
    .input(
      v.object({
        fen: v.string(),
        multiPv: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        variant: v.optional(VariantKeySchema),
      }),
    )
    .output(CloudEvalSchema),
  getApiExternalEngine: oc
    .route({
      method: 'GET',
      path: '/api/external-engine',
      tags: ['External engine'],
      summary: 'List external engines',
      description:
        'Lists all external engines that have been registered for the user,\nand the credentials required to use them.\n',
      successDescription: 'A list of external engines.',
    })
    .output(v.array(ExternalEngineSchema)),
  postApiExternalEngine: oc
    .route({
      method: 'POST',
      path: '/api/external-engine',
      tags: ['External engine'],
      summary: 'Create external engine',
      description:
        'Registers a new external engine for the user. It can then be selected\nand used on the analysis board.\nAfter registering, the provider should start waiting for analyis requests.\n',
      successDescription: 'The registered engine.',
    })
    .input(ExternalEngineRegistrationSchema)
    .output(ExternalEngineSchema),
  getApiExternalEngineId: oc
    .route({
      method: 'GET',
      path: '/api/external-engine/{id}',
      tags: ['External engine'],
      summary: 'Get external engine',
      description: 'Get properties and credentials of an external engine.\n',
      successDescription: 'A registered engine.',
    })
    .input(v.object({ id: v.string() }))
    .output(ExternalEngineSchema),
  putApiExternalEngineId: oc
    .route({
      method: 'PUT',
      path: '/api/external-engine/{id}',
      tags: ['External engine'],
      summary: 'Update external engine',
      description: 'Updates the properties of an external engine.\n',
      successDescription: 'A registered engine.',
    })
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
    .output(ExternalEngineSchema),
  deleteApiExternalEngineId: oc
    .route({
      method: 'DELETE',
      path: '/api/external-engine/{id}',
      tags: ['External engine'],
      summary: 'Delete external engine',
      description: 'Unregisters an external engine.\n',
      successDescription: 'Engine successfully deleted',
    })
    .input(v.object({ id: v.string() }))
    .output(OkSchema),
  postApiExternalEngineIdAnalyse: oc
    .route({
      method: 'POST',
      path: '/api/external-engine/{id}/analyse',
      tags: ['External engine'],
      summary: 'Analyse with external engine',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/{id}/analyse`**\n\nRequest analysis from an external engine.\nResponse content is streamed as [newline delimited JSON](#description/streaming-with-nd-json).\nThe properties are based on the [UCI specification](https://backscattering.de/chess/uci/#engine).\nAnalysis stops when the client goes away, the requested limit\nis reached, or the provider goes away.\n',
      successDescription: 'Stream of analysis output',
    })
    .input(
      v.object({
        id: v.string(),
        clientSecret: v.pipe(v.string(), v.metadata({ examples: ['ees_mdF2hK0hlKGSPeC6'] })),
        work: ExternalEngineWorkSchema,
      }),
    ),
  postApiExternalEngineWork: oc
    .route({
      method: 'POST',
      path: '/api/external-engine/work',
      tags: ['External engine'],
      summary: 'Acquire analysis request',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work`**\n\nWait for an analysis requests to any of the external engines that\nhave been registered with the given `providerSecret`.\nUses long polling.\nAfter acquiring a request, the provider should immediately\n[start streaming the results](#tag/external-engine/POST/api/external-engine/work/{id}).\n',
      successDescription: 'Analysis has been requested',
    })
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
    ),
  postApiExternalEngineWorkId: oc
    .route({
      method: 'POST',
      path: '/api/external-engine/work/{id}',
      tags: ['External engine'],
      summary: 'Answer analysis request',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work/{id}`**\n\nSubmit a stream of analysis as [UCI output](https://backscattering.de/chess/uci/#engine-info).\n* The engine should always be in `UCI_Chess960` mode.\n* `UCI_AnalyseMode` enabled if available.\n* Engine produces `info` with at least:\n  - `depth`\n  - `multipv` (between 1 and 5)\n  - `score`\n  - `nodes`\n  - `time`\n  - `pv`\n* Engine finally sends `bestmove`:\n  - with a move or `(none)`\n  - optionally, with `ponder` move\n\nThe endpoint may close the connection at any time, indicating that\nthe requester has gone away and analysis should be stopped.\n',
      successDescription: 'Thanks',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['aingoohiJee2sius'] })) })),
  getOauth: oc
    .route({
      method: 'GET',
      path: '/oauth',
      tags: ['OAuth'],
      summary: 'Request authorization code',
      description:
        'OAuth2 authorization endpoint.\nStart the OAuth2 Authorization Code Flow with PKCE by securely\ngenerating two random strings unique to each authorization\nrequest:\n\n* `code_verifier`\n* `state`\n\nStore these in session storage. Make sure not to reveal `code_verifier`\nto eavesdroppers. Do not show it in URLs, do not abuse `state` to store\nit, do not send it over insecure connections. However it is fine if\nthe user themselves can extract `code_verifier`, which will always be\npossible for fully client-side apps.\nThen send the user to this endpoint. They will be prompted to grant\nauthorization and then be redirected back to the given `redirect_uri`.\nIf the authorization failed, the following query string parameters will\nbe appended to the redirection:\n\n* `error`, in particular with value `access_denied` if the user\n   cancelled authorization\n* `error_description` to aid debugging\n* `state`, exactly as passed in the `state` parameter\n\nIf the authorization succeeded, the following query string parameters\nwill be appended to the redirection:\n\n* `code`, containing a fresh short-lived authorization code\n* `state`, exactly as passed in the `state` parameter\n\nNext, to defend against cross site request forgery, check that the\nreturned `state` matches the `state` you originally generated.\n\nFinally, continue by using the authorization code to\n[obtain an access token](#tag/oauth/POST/api/token).\n',
      successDescription: 'Authorization prompt will be displayed to the user.',
    })
    .input(
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.string(),
        code_challenge_method: v.literal('S256'),
        code_challenge: v.string(),
        scope: v.optional(v.string()),
        username: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    ),
  postApiToken: oc
    .route({
      method: 'POST',
      path: '/api/token',
      tags: ['OAuth'],
      summary: 'Obtain access token',
      description: 'OAuth2 token endpoint. Exchanges an authorization code for an access token.\n',
      successDescription: 'Access token successfully obtained.',
    })
    .output(
      v.object({
        token_type: v.string(),
        access_token: v.string(),
        expires_in: v.pipe(v.number(), v.integer()),
      }),
    ),
  deleteApiToken: oc.route({
    method: 'DELETE',
    path: '/api/token',
    tags: ['OAuth'],
    summary: 'Revoke access token',
    description: 'Revokes the access token sent as Bearer for this request.',
    successStatus: 204,
    successDescription: 'Access token revoked.',
  }),
  postApiTokenTest: oc
    .route({
      method: 'POST',
      path: '/api/token/test',
      tags: ['OAuth'],
      summary: 'Test multiple OAuth tokens',
      description:
        'For up to 1000 OAuth tokens,\nreturns their associated user ID and scopes,\nor `null` if the token is invalid.\nThe method is `POST` so a longer list of tokens can be sent in the request body.\n',
      successDescription: 'The representation of the OAuth tokens.',
    })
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
    ),
  getMasters: oc
    .route({
      method: 'GET',
      path: '/masters',
      tags: ['Opening Explorer'],
      summary: 'Masters database',
      description:
        '**Endpoint: <https://explorer.lichess.org/masters>**\n\nExample: `curl https://explorer.lichess.org/masters?play=d2d4,d7d5,c2c4,c7c6,c4d5`\n',
      successDescription: 'Opening statistics and game references for the position.',
    })
    .input(
      v.object({
        fen: v.optional(v.string()),
        play: v.optional(v.optional(v.string(), '')),
        since: v.optional(v.optional(v.string(), '1952-01')),
        until: v.optional(v.optional(v.string(), '3000-12')),
        moves: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '12',
            ),
            v.metadata({ default: 12 }),
          ),
        ),
        topGames: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 15 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(15),
              ),
              '15',
            ),
            v.metadata({ default: 15 }),
          ),
        ),
      }),
    )
    .output(OpeningExplorerMastersSchema),
  getLichess: oc
    .route({
      method: 'GET',
      path: '/lichess',
      tags: ['Opening Explorer'],
      summary: 'Lichess games',
      description:
        '**Endpoint: <https://explorer.lichess.org/lichess>**\n\nAggregated rated games from all Lichess players.\n\nExample: `curl https://explorer.lichess.org/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=2200,2500&fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR%20w%20KQkq%20-%200%201`\n',
      successDescription: 'Opening statistics and game references for the position.',
    })
    .input(
      v.object({
        variant: v.optional(v.optional(VariantKeySchema, 'standard')),
        fen: v.optional(v.string()),
        play: v.optional(v.optional(v.string(), '')),
        speeds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SpeedSchema),
          ),
        ),
        ratings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1000),
                  v.literal(1200),
                  v.literal(1400),
                  v.literal(1600),
                  v.literal(1800),
                  v.literal(2000),
                  v.literal(2200),
                  v.literal(2500),
                ]),
              ),
            ),
          ),
        ),
        since: v.optional(v.optional(v.string(), '1952-01')),
        until: v.optional(v.optional(v.string(), '3000-12')),
        moves: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '12',
            ),
            v.metadata({ default: 12 }),
          ),
        ),
        topGames: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(4),
              ),
              '4',
            ),
            v.metadata({ default: 4 }),
          ),
        ),
        recentGames: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(4),
              ),
              '4',
            ),
            v.metadata({ default: 4 }),
          ),
        ),
        history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(OpeningExplorerLichessSchema),
  getPlayer: oc
    .route({
      method: 'GET',
      path: '/player',
      tags: ['Opening Explorer'],
      summary: 'Player games',
      description:
        '**Endpoint: <https://explorer.lichess.org/player>**\n\nGames of a Lichess player.\n\nResponds with a stream of [newline delimited JSON](#description/streaming-with-nd-json). Will start indexing\non demand, immediately respond with the current results, and stream\nmore updates until indexing is complete. The stream is throttled\nand deduplicated. Empty lines may be sent to avoid timeouts.\n\nWill index new games at most once per minute, and revisit previously\nongoing games at most once every day.\n\nExample: `curl https://explorer.lichess.org/player?player=revoof&color=white&play=d2d4,d7d5&recentGames=1`\n',
      successDescription: 'Opening statistics and game references for the position.',
    })
    .input(
      v.object({
        player: v.string(),
        color: v.picklist(['white', 'black']),
        variant: v.optional(v.optional(VariantKeySchema, 'standard')),
        fen: v.optional(v.string()),
        play: v.optional(v.optional(v.string(), '')),
        speeds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SpeedSchema),
          ),
        ),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['casual', 'rated'])),
          ),
        ),
        since: v.optional(v.optional(v.string(), '1952-01')),
        until: v.optional(v.optional(v.string(), '3000-12')),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        recentGames: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 8 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(8),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  getMastersPgnGameId: oc
    .route({
      method: 'GET',
      path: '/masters/pgn/{gameId}',
      tags: ['Opening Explorer'],
      summary: 'OTB master game',
      description:
        '**Endpoint: `https://explorer.lichess.org/masters/pgn/{gameId}`**\n\nExample: `curl https://explorer.lichess.org/masters/pgn/aAbqI4ey`\n',
      successDescription: 'The PGN representation of the game.',
    })
    .input(v.object({ gameId: v.string() })),
  getStandard: oc
    .route({
      method: 'GET',
      path: '/standard',
      tags: ['Tablebase'],
      summary: 'Tablebase lookup',
      description:
        '**Endpoint: <https://tablebase.lichess.org>**\n\nExample: `curl http://tablebase.lichess.org/standard?fen=4k3/6KP/8/8/8/8/7p/8_w_-_-_0_1`\n',
      successDescription: 'The tablebase information for the position in standard chess.',
    })
    .input(
      v.object({ fen: v.string(), dtc: v.optional(v.picklist(['never', 'auxiliary', 'always'])) }),
    )
    .output(TablebaseJsonSchema),
  getAtomic: oc
    .route({
      method: 'GET',
      path: '/atomic',
      tags: ['Tablebase'],
      summary: 'Tablebase lookup for Atomic chess',
      description: '**Endpoint: <https://tablebase.lichess.org>**\n',
      successDescription: 'The tablebase information for the position in atomic chess.',
    })
    .input(v.object({ fen: v.string() }))
    .output(TablebaseJsonSchema),
  getAntichess: oc
    .route({
      method: 'GET',
      path: '/antichess',
      tags: ['Tablebase'],
      summary: 'Tablebase lookup for Antichess',
      description: '**Endpoint: <https://tablebase.lichess.org>**\n',
      successDescription: 'The tablebase information for the position in antichess.',
    })
    .input(v.object({ fen: v.string() }))
    .output(TablebaseJsonSchema),
}
