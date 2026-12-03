import * as z from 'zod'

export const FlairSchema = z
  .string()
  .meta({
    description:
      'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
  })

export type FlairSchema = z.infer<typeof FlairSchema>

export const TitleSchema = z
  .enum(['GM', 'WGM', 'IM', 'WIM', 'FM', 'WFM', 'NM', 'CM', 'WCM', 'WNM', 'LM', 'BOT'])
  .meta({ description: 'only appears if the user is a titled player or a bot user' })

export type TitleSchema = z.infer<typeof TitleSchema>

export const PatronSchema = z
  .boolean()
  .meta({
    description: 'Use patronColor value instead to determine if player is a patron.\n',
    deprecated: true,
  })

export type PatronSchema = z.infer<typeof PatronSchema>

export const PatronColorSchema = z
  .int()
  .min(1)
  .max(10)
  .meta({
    description:
      'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
  })

export type PatronColorSchema = z.infer<typeof PatronColorSchema>

export const TopUserSchema = z.object({
  id: z.string(),
  username: z.string(),
  perfs: z.record(z.string(), z.object({ rating: z.int(), progress: z.int() })).exactOptional(),
  title: TitleSchema.exactOptional(),
  patron: PatronSchema.exactOptional(),
  patronColor: PatronColorSchema.exactOptional(),
  online: z.boolean().exactOptional(),
})

export type TopUserSchema = z.infer<typeof TopUserSchema>

export const PerfTop10Schema = z.array(TopUserSchema).length(10)

export type PerfTop10Schema = z.infer<typeof PerfTop10Schema>

export const Top10sSchema = z.object({
  bullet: PerfTop10Schema,
  blitz: PerfTop10Schema,
  rapid: PerfTop10Schema,
  classical: PerfTop10Schema,
  ultraBullet: PerfTop10Schema,
  crazyhouse: PerfTop10Schema,
  chess960: PerfTop10Schema,
  kingOfTheHill: PerfTop10Schema,
  threeCheck: PerfTop10Schema,
  antichess: PerfTop10Schema,
  atomic: PerfTop10Schema,
  horde: PerfTop10Schema,
  racingKings: PerfTop10Schema,
})

export type Top10sSchema = z.infer<typeof Top10sSchema>

export const LeaderboardSchema = z.object({ users: z.array(TopUserSchema) })

export type LeaderboardSchema = z.infer<typeof LeaderboardSchema>

export const PerfSchema = z.object({
  games: z.int(),
  rating: z.int(),
  rd: z.int().meta({ description: 'rating deviation' }),
  prog: z.int(),
  prov: z
    .boolean()
    .meta({
      description:
        "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
    })
    .exactOptional(),
  rank: z
    .int()
    .meta({ description: 'global lichess ranking, only appears for recently active players' })
    .exactOptional(),
})

export type PerfSchema = z.infer<typeof PerfSchema>

export const PuzzleModePerfSchema = z.object({ runs: z.int(), score: z.int() })

export type PuzzleModePerfSchema = z.infer<typeof PuzzleModePerfSchema>

export const PerfsSchema = z.object({
  chess960: PerfSchema.exactOptional(),
  atomic: PerfSchema.exactOptional(),
  racingKings: PerfSchema.exactOptional(),
  ultraBullet: PerfSchema.exactOptional(),
  blitz: PerfSchema.exactOptional(),
  kingOfTheHill: PerfSchema.exactOptional(),
  threeCheck: PerfSchema.exactOptional(),
  antichess: PerfSchema.exactOptional(),
  crazyhouse: PerfSchema.exactOptional(),
  bullet: PerfSchema.exactOptional(),
  correspondence: PerfSchema.exactOptional(),
  horde: PerfSchema.exactOptional(),
  puzzle: PerfSchema.exactOptional(),
  classical: PerfSchema.exactOptional(),
  rapid: PerfSchema.exactOptional(),
  storm: PuzzleModePerfSchema.exactOptional(),
  racer: PuzzleModePerfSchema.exactOptional(),
  streak: PuzzleModePerfSchema.exactOptional(),
})

export type PerfsSchema = z.infer<typeof PerfsSchema>

export const ProfileSchema = z.object({
  flag: z.string().exactOptional(),
  location: z.string().exactOptional(),
  bio: z.string().exactOptional(),
  realName: z.string().exactOptional(),
  fideRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  uscfRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  ecfRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  cfcRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  rcfRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  dsbRating: z.int().meta({ description: 'only appears if a user has set them' }).exactOptional(),
  links: z.string().exactOptional(),
})

export type ProfileSchema = z.infer<typeof ProfileSchema>

export const PlayTimeSchema = z.object({
  total: z.int(),
  tv: z.int(),
  human: z.int().exactOptional(),
})

export type PlayTimeSchema = z.infer<typeof PlayTimeSchema>

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
  perfs: PerfsSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  flair: FlairSchema.exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: "only appears if a user's account is closed" })
    .exactOptional(),
  tosViolation: z
    .boolean()
    .meta({
      description:
        "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
    })
    .exactOptional(),
  profile: ProfileSchema.exactOptional(),
  seenAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  playTime: PlayTimeSchema.exactOptional(),
  patron: PatronSchema.exactOptional(),
  patronColor: PatronColorSchema.exactOptional(),
  verified: z.boolean().exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const CountSchema = z.object({
  all: z.int(),
  rated: z.int(),
  ai: z.int().exactOptional(),
  draw: z.int(),
  drawH: z.int().exactOptional(),
  loss: z.int(),
  lossH: z.int().exactOptional(),
  win: z.int(),
  winH: z.int().exactOptional(),
  bookmark: z.int(),
  playing: z.int(),
  import: z.int(),
  me: z.int(),
})

export type CountSchema = z.infer<typeof CountSchema>

export const UserStreamerSchema = z.object({
  twitch: z.object({ channel: z.url().exactOptional() }).exactOptional(),
  youtube: z.object({ channel: z.url().exactOptional() }).exactOptional(),
})

export type UserStreamerSchema = z.infer<typeof UserStreamerSchema>

export const UserExtendedSchema = z.intersection(
  UserSchema,
  z.object({
    url: z.url(),
    playing: z.url().exactOptional(),
    count: CountSchema.exactOptional(),
    streaming: z.boolean().exactOptional(),
    streamer: UserStreamerSchema.exactOptional(),
    followable: z
      .boolean()
      .meta({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      })
      .exactOptional(),
    following: z
      .boolean()
      .meta({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      })
      .exactOptional(),
    blocking: z
      .boolean()
      .meta({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      })
      .exactOptional(),
    fideId: z.number().exactOptional(),
  }),
)

export type UserExtendedSchema = z.infer<typeof UserExtendedSchema>

export const PerfTypeSchema = z.enum([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
  'chess960',
  'crazyhouse',
  'antichess',
  'atomic',
  'horde',
  'kingOfTheHill',
  'racingKings',
  'threeCheck',
])

export type PerfTypeSchema = z.infer<typeof PerfTypeSchema>

export const RatingHistoryEntrySchema = z.object({
  name: z.xor([z.literal('puzzle'), PerfTypeSchema]).exactOptional(),
  points: z
    .array(z.array(z.int()).length(4).meta({ description: '[year, month, day, rating]' }))
    .exactOptional(),
})

export type RatingHistoryEntrySchema = z.infer<typeof RatingHistoryEntrySchema>

export const RatingHistorySchema = z.array(RatingHistoryEntrySchema)

export type RatingHistorySchema = z.infer<typeof RatingHistorySchema>

export const LightUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  flair: FlairSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  patron: PatronSchema.exactOptional(),
  patronColor: PatronColorSchema.exactOptional(),
})

export type LightUserSchema = z.infer<typeof LightUserSchema>

export const PerfStatSchema = z.object({
  user: z.object({ name: z.string() }),
  perf: z.object({
    glicko: z
      .object({
        rating: z.number().exactOptional(),
        deviation: z.number().exactOptional(),
        provisional: z.boolean().exactOptional(),
      })
      .exactOptional(),
    nb: z.int().exactOptional(),
    progress: z.int().exactOptional(),
  }),
  rank: z.int().nullable(),
  percentile: z.number(),
  stat: z.object({
    highest: z
      .object({ int: z.int(), at: z.iso.datetime({ offset: true }), gameId: z.string() })
      .exactOptional(),
    lowest: z
      .object({ int: z.int(), at: z.iso.datetime({ offset: true }), gameId: z.string() })
      .exactOptional(),
    bestWins: z.object({
      results: z.array(
        z.object({
          opRating: z.int(),
          opId: LightUserSchema,
          at: z.iso.datetime({ offset: true }),
          gameId: z.string(),
        }),
      ),
    }),
    worstLosses: z.object({
      results: z.array(
        z.object({
          opRating: z.int(),
          opId: LightUserSchema,
          at: z.iso.datetime({ offset: true }),
          gameId: z.string(),
        }),
      ),
    }),
    count: z.object({
      all: z.int(),
      rated: z.int(),
      win: z.int(),
      loss: z.int(),
      draw: z.int(),
      tour: z.int(),
      berserk: z.int(),
      opAvg: z.number(),
      seconds: z.int(),
      disconnects: z.int(),
    }),
    resultStreak: z.object({
      win: z.object({
        cur: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
        max: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
      }),
      loss: z.object({
        cur: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
        max: z.object({
          v: z.int(),
          from: z.object({ at: z.string(), gameId: z.string() }).exactOptional(),
          to: z.object({ at: z.string(), gameId: z.string() }).exactOptional(),
        }),
      }),
    }),
    playStreak: z.object({
      nb: z.object({
        cur: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
        max: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
      }),
      time: z.object({
        cur: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
        max: z.object({
          v: z.int(),
          from: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
          to: z
            .object({ at: z.iso.datetime({ offset: true }), gameId: z.string() })
            .exactOptional(),
        }),
      }),
      lastDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  }),
})

export type PerfStatSchema = z.infer<typeof PerfStatSchema>

export const UserActivityScoreSchema = z.object({
  win: z.int(),
  loss: z.int(),
  draw: z.int(),
  rp: z.object({ before: z.int(), after: z.int() }),
})

export type UserActivityScoreSchema = z.infer<typeof UserActivityScoreSchema>

export const GameColorSchema = z.enum(['white', 'black'])

export type GameColorSchema = z.infer<typeof GameColorSchema>

export const VariantKeySchema = z
  .enum([
    'standard',
    'chess960',
    'crazyhouse',
    'antichess',
    'atomic',
    'horde',
    'kingOfTheHill',
    'racingKings',
    'threeCheck',
    'fromPosition',
  ])
  .default('standard')

export type VariantKeySchema = z.infer<typeof VariantKeySchema>

export const UserActivityCorrespondenceGameSchema = z.object({
  id: z.string(),
  color: GameColorSchema,
  url: z.url(),
  variant: VariantKeySchema.exactOptional(),
  speed: z.literal('correspondence').exactOptional(),
  perf: z.literal('correspondence').exactOptional(),
  rated: z.boolean().exactOptional(),
  opponent: z.xor([
    z.object({ aiLevel: z.int() }),
    z.object({ user: z.string(), rating: z.int() }),
  ]),
})

export type UserActivityCorrespondenceGameSchema = z.infer<
  typeof UserActivityCorrespondenceGameSchema
>

export const UserActivityFollowListSchema = z.object({
  ids: z.array(z.string()),
  nb: z.int().exactOptional(),
})

export type UserActivityFollowListSchema = z.infer<typeof UserActivityFollowListSchema>

export const UserActivitySchema = z.object({
  interval: z.object({ start: z.int(), end: z.int() }),
  games: z
    .object({
      chess960: UserActivityScoreSchema.exactOptional(),
      atomic: UserActivityScoreSchema.exactOptional(),
      racingKings: UserActivityScoreSchema.exactOptional(),
      ultraBullet: UserActivityScoreSchema.exactOptional(),
      blitz: UserActivityScoreSchema.exactOptional(),
      kingOfTheHill: UserActivityScoreSchema.exactOptional(),
      bullet: UserActivityScoreSchema.exactOptional(),
      correspondence: UserActivityScoreSchema.exactOptional(),
      horde: UserActivityScoreSchema.exactOptional(),
      puzzle: UserActivityScoreSchema.exactOptional(),
      classical: UserActivityScoreSchema.exactOptional(),
      rapid: UserActivityScoreSchema.exactOptional(),
    })
    .exactOptional(),
  puzzles: z.object({ score: UserActivityScoreSchema.exactOptional() }).exactOptional(),
  storm: PuzzleModePerfSchema.exactOptional(),
  racer: PuzzleModePerfSchema.exactOptional(),
  streak: PuzzleModePerfSchema.exactOptional(),
  tournaments: z
    .object({
      nb: z.int().exactOptional(),
      best: z
        .array(
          z.object({
            tournament: z.object({ id: z.string(), name: z.string() }),
            nbGames: z.int(),
            score: z.int(),
            rank: z.int(),
            rankPercent: z.int(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  practice: z
    .array(z.object({ url: z.string(), name: z.string(), nbPositions: z.int() }))
    .exactOptional(),
  simuls: z.array(z.string()).exactOptional(),
  correspondenceMoves: z
    .object({ nb: z.int(), games: z.array(UserActivityCorrespondenceGameSchema) })
    .exactOptional(),
  correspondenceEnds: z
    .object({
      correspondence: z.object({
        score: UserActivityScoreSchema,
        games: z.array(UserActivityCorrespondenceGameSchema),
      }),
    })
    .exactOptional(),
  follows: z
    .object({
      in: UserActivityFollowListSchema.exactOptional(),
      out: UserActivityFollowListSchema.exactOptional(),
    })
    .exactOptional(),
  studies: z.array(z.object({ id: z.string(), name: z.string() })).exactOptional(),
  teams: z
    .array(z.object({ url: z.url(), name: z.string(), flair: FlairSchema.exactOptional() }))
    .exactOptional(),
  posts: z
    .array(
      z.object({
        topicUrl: z.string(),
        topicName: z.string(),
        posts: z.array(z.object({ url: z.string(), text: z.string() })),
      }),
    )
    .exactOptional(),
  patron: z.object({ months: z.int() }).exactOptional(),
  stream: z.boolean().exactOptional(),
})

export type UserActivitySchema = z.infer<typeof UserActivitySchema>

export const PuzzleAndGameSchema = z.object({
  game: z.strictObject({
    clock: z.string(),
    id: z.string(),
    perf: z.object({ key: PerfTypeSchema, name: z.string() }),
    pgn: z.string(),
    players: z
      .array(
        z.object({
          color: GameColorSchema,
          flair: FlairSchema.exactOptional(),
          id: z.string(),
          name: z.string(),
          patron: PatronSchema.exactOptional(),
          patronColor: PatronColorSchema.exactOptional(),
          rating: z.int(),
          title: TitleSchema.exactOptional(),
        }),
      )
      .length(2),
    rated: z.boolean(),
  }),
  puzzle: z.strictObject({
    id: z.string(),
    initialPly: z.int(),
    plays: z.int(),
    rating: z.int(),
    fen: z.string().exactOptional(),
    lastMove: z.string().meta({ description: 'In UCI format, e.g. "e2e4"' }).exactOptional(),
    solution: z.array(z.string()),
    themes: z.array(z.string()),
  }),
})

export type PuzzleAndGameSchema = z.infer<typeof PuzzleAndGameSchema>

export const PuzzleGlickoSchema = z.object({
  rating: z.number().exactOptional(),
  deviation: z.number().exactOptional(),
  provisional: z.boolean().exactOptional(),
})

export type PuzzleGlickoSchema = z.infer<typeof PuzzleGlickoSchema>

export const PuzzleBatchSelectSchema = z.object({
  puzzles: z.array(PuzzleAndGameSchema).exactOptional(),
  glicko: PuzzleGlickoSchema.exactOptional(),
})

export type PuzzleBatchSelectSchema = z.infer<typeof PuzzleBatchSelectSchema>

export const PuzzleBatchSolveRequestSchema = z.object({
  solutions: z
    .array(
      z.object({
        id: z.string().exactOptional(),
        win: z.boolean().exactOptional(),
        rated: z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type PuzzleBatchSolveRequestSchema = z.infer<typeof PuzzleBatchSolveRequestSchema>

export const PuzzleBatchSolveResponseSchema = z.object({
  puzzles: z.array(PuzzleAndGameSchema).exactOptional(),
  glicko: PuzzleGlickoSchema.exactOptional(),
  rounds: z
    .array(
      z.object({
        id: z.string().exactOptional(),
        win: z.boolean().exactOptional(),
        ratingDiff: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type PuzzleBatchSolveResponseSchema = z.infer<typeof PuzzleBatchSolveResponseSchema>

export const PuzzleActivitySchema = z.object({
  date: z.int(),
  puzzle: z.object({
    fen: z.string(),
    id: z.string(),
    lastMove: z.string(),
    plays: z.int(),
    rating: z.int(),
    solution: z.array(z.string()),
    themes: z.array(z.string()),
  }),
  win: z.boolean(),
})

export type PuzzleActivitySchema = z.infer<typeof PuzzleActivitySchema>

export const PuzzleReplaySchema = z.object({
  replay: z.object({
    days: z.int(),
    theme: z.string(),
    nb: z.int(),
    remaining: z.array(z.string()),
  }),
  angle: z.object({ key: z.string(), name: z.string(), desc: z.string() }),
})

export type PuzzleReplaySchema = z.infer<typeof PuzzleReplaySchema>

export const PuzzlePerformanceSchema = z.object({
  firstWins: z.int(),
  nb: z.int(),
  performance: z.int(),
  puzzleRatingAvg: z.int(),
  replayWins: z.int(),
})

export type PuzzlePerformanceSchema = z.infer<typeof PuzzlePerformanceSchema>

export const PuzzleDashboardSchema = z.object({
  days: z.int(),
  global: PuzzlePerformanceSchema,
  themes: z.record(z.string(), z.object({ results: PuzzlePerformanceSchema, theme: z.string() })),
})

export type PuzzleDashboardSchema = z.infer<typeof PuzzleDashboardSchema>

export const PuzzleStormDashboardSchema = z.object({
  days: z.array(
    z.object({
      _id: z.string(),
      combo: z.int(),
      errors: z.int(),
      highest: z.int(),
      moves: z.int(),
      runs: z.int(),
      score: z.int(),
      time: z.int(),
    }),
  ),
  high: z.object({ allTime: z.int(), day: z.int(), month: z.int(), week: z.int() }),
})

export type PuzzleStormDashboardSchema = z.infer<typeof PuzzleStormDashboardSchema>

export const PuzzleRacerSchema = z.object({ id: z.string(), url: z.url() })

export type PuzzleRacerSchema = z.infer<typeof PuzzleRacerSchema>

export const PuzzleRaceResultsSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the puzzle race' }),
  owner: z.string().meta({ description: 'Owner of the puzzle race' }),
  players: z
    .array(
      z.object({
        name: z.string().meta({ description: 'Player username' }),
        score: z.int().meta({ description: "Player's current score in the race" }),
        id: z
          .string()
          .meta({ description: 'User ID. Missing if player is anonymous.' })
          .exactOptional(),
        flair: z.string().meta({ description: "User's flair icon" }).exactOptional(),
        patron: PatronSchema.exactOptional(),
        patronColor: PatronColorSchema.exactOptional(),
      }),
    )
    .meta({ description: 'List of players participating in the race' }),
  puzzles: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Puzzle ID' }),
        fen: z.string().meta({ description: 'X-FEN position of the puzzle' }),
        line: z.string().meta({ description: 'Solution moves sequence' }),
        rating: z.int().meta({ description: 'Puzzle Glicko2 rating' }),
      }),
    )
    .meta({ description: 'List of puzzles in the race' }),
  finishesAt: z.int().meta({ description: 'Timestamp in milliseconds when the race finishes' }),
  startsAt: z.int().meta({ description: 'Timestamp in milliseconds when the race started' }),
})

export type PuzzleRaceResultsSchema = z.infer<typeof PuzzleRaceResultsSchema>

export const NotFoundSchema = z.object({ error: z.string() })

export type NotFoundSchema = z.infer<typeof NotFoundSchema>

export const UserPreferencesSchema = z.object({
  bgImg: z.url().exactOptional(),
  is3d: z.boolean().exactOptional(),
  theme: z
    .enum([
      'blue',
      'blue2',
      'blue3',
      'blue-marble',
      'canvas',
      'wood',
      'wood2',
      'wood3',
      'wood4',
      'maple',
      'maple2',
      'brown',
      'leather',
      'green',
      'marble',
      'green-plastic',
      'grey',
      'metal',
      'olive',
      'newspaper',
      'purple',
      'purple-diag',
      'pink',
      'ic',
    ])
    .exactOptional(),
  pieceSet: z
    .enum([
      'cburnett',
      'merida',
      'alpha',
      'pirouetti',
      'chessnut',
      'chess7',
      'reillycraig',
      'companion',
      'riohacha',
      'kosal',
      'leipzig',
      'fantasy',
      'spatial',
      'california',
      'pixel',
      'maestro',
      'fresca',
      'cardinal',
      'gioco',
      'tatiana',
      'staunty',
      'governor',
      'dubrovny',
      'icpieces',
      'shapes',
      'letter',
    ])
    .exactOptional(),
  theme3d: z
    .enum([
      'Black-White-Aluminium',
      'Brushed-Aluminium',
      'China-Blue',
      'China-Green',
      'China-Grey',
      'China-Scarlet',
      'Classic-Blue',
      'Gold-Silver',
      'Light-Wood',
      'Power-Coated',
      'Rosewood',
      'Marble',
      'Wax',
      'Jade',
      'Woodi',
    ])
    .exactOptional(),
  pieceSet3d: z
    .enum([
      'Basic',
      'Wood',
      'Metal',
      'RedVBlue',
      'ModernJade',
      'ModernWood',
      'Glass',
      'Trimmed',
      'Experimental',
      'Staunton',
      'CubesAndPi',
    ])
    .exactOptional(),
  soundSet: z
    .enum(['silent', 'standard', 'piano', 'nes', 'sfx', 'futuristic', 'robot', 'music', 'speech'])
    .exactOptional(),
  blindfold: z.int().exactOptional(),
  autoQueen: z
    .int()
    .meta({ description: '1 = Never, 2 = When premoving, 3 = Always' })
    .exactOptional(),
  autoThreefold: z
    .int()
    .meta({ description: '0 = Never, 2 = When time remaining < 30 seconds,  3 = Always' })
    .exactOptional(),
  takeback: z
    .int()
    .meta({ description: '1 = Never, 2 = In casual games only, 3 = Always' })
    .exactOptional(),
  moretime: z
    .int()
    .meta({ description: '1 = Never, 2 = In casual games only, 3 = Always' })
    .exactOptional(),
  clockTenths: z
    .int()
    .meta({ description: '0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always' })
    .exactOptional(),
  clockBar: z.boolean().exactOptional(),
  clockSound: z.boolean().exactOptional(),
  premove: z.boolean().exactOptional(),
  animation: z
    .int()
    .meta({ description: '0 = None, 1 = Fast, 2 = Normal, 3 = Slow' })
    .exactOptional(),
  pieceNotation: z
    .int()
    .meta({ description: '0 = Chess piece symbol, 1 = KQRBN Letter' })
    .exactOptional(),
  captured: z.boolean().exactOptional(),
  follow: z.boolean().exactOptional(),
  highlight: z.boolean().exactOptional(),
  destination: z.boolean().exactOptional(),
  coords: z
    .int()
    .meta({ description: '0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares' })
    .exactOptional(),
  replay: z.int().exactOptional(),
  challenge: z.int().exactOptional(),
  message: z.int().exactOptional(),
  submitMove: z.int().exactOptional(),
  confirmResign: z
    .int()
    .meta({ description: '1 = Confirm resignation and draw offers, 0 = Do not confirm' })
    .exactOptional(),
  insightShare: z.int().exactOptional(),
  keyboardMove: z.int().meta({ description: '1 = input moves with the keyboard' }).exactOptional(),
  voiceMove: z.boolean().exactOptional(),
  zen: z.int().meta({ description: '0 = No, 1 = yes, 2 = in-game only' }).exactOptional(),
  ratings: z
    .int()
    .meta({ description: '0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game' })
    .exactOptional(),
  moveEvent: z.int().exactOptional(),
  rookCastle: z
    .int()
    .meta({ description: '0 = Move king two squares, 1 = Move king onto rook' })
    .exactOptional(),
  flairs: z.boolean().meta({ description: 'Show player flairs' }).exactOptional(),
  sayGG: z
    .union([z.literal(0), z.literal(1), z.literal(2)])
    .meta({ description: '0 = No, 1 = When losing, 2 = When losing or drawing' })
    .exactOptional(),
})

export type UserPreferencesSchema = z.infer<typeof UserPreferencesSchema>

export const OkSchema = z.object({ ok: z.boolean() })

export type OkSchema = z.infer<typeof OkSchema>

export const GamePgnSchema = z.string()

export type GamePgnSchema = z.infer<typeof GamePgnSchema>

export const SpeedSchema = z.enum([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
])

export type SpeedSchema = z.infer<typeof SpeedSchema>

export const GameStatusNameSchema = z.enum([
  'created',
  'started',
  'aborted',
  'mate',
  'resign',
  'stalemate',
  'timeout',
  'draw',
  'outoftime',
  'cheat',
  'noStart',
  'unknownFinish',
  'insufficientMaterialClaim',
  'variantEnd',
])

export type GameStatusNameSchema = z.infer<typeof GameStatusNameSchema>

export const GamePlayerUserSchema = z.object({
  user: LightUserSchema,
  rating: z.int(),
  ratingDiff: z.int().exactOptional(),
  name: z.string().exactOptional(),
  provisional: z.boolean().exactOptional(),
  analysis: z
    .object({
      inaccuracy: z.int(),
      mistake: z.int(),
      blunder: z.int(),
      acpl: z.int(),
      accuracy: z.int().exactOptional(),
      phases: z
        .object({
          opening: z.int().exactOptional(),
          middlegame: z.int().exactOptional(),
          endgame: z.int().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  team: z.string().exactOptional(),
  berserk: z
    .boolean()
    .meta({ description: 'Whether the player berserked. Only present in Arena tournament games.' })
    .exactOptional(),
})

export type GamePlayerUserSchema = z.infer<typeof GamePlayerUserSchema>

export const GamePlayerAiSchema = z
  .object({
    aiLevel: z.int(),
    analysis: z
      .object({
        inaccuracy: z.int(),
        mistake: z.int(),
        blunder: z.int(),
        acpl: z.int(),
        accuracy: z.int().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
  })

export type GamePlayerAiSchema = z.infer<typeof GamePlayerAiSchema>

export const GamePlayersSchema = z.object({
  white: z.xor([GamePlayerUserSchema, GamePlayerAiSchema]),
  black: z.xor([GamePlayerUserSchema, GamePlayerAiSchema]),
})

export type GamePlayersSchema = z.infer<typeof GamePlayersSchema>

export const GameOpeningSchema = z.object({ eco: z.string(), name: z.string(), ply: z.int() })

export type GameOpeningSchema = z.infer<typeof GameOpeningSchema>

export const GameMoveAnalysisSchema = z.object({
  eval: z.int().meta({ description: 'Evaluation in centipawns' }).exactOptional(),
  mate: z.int().meta({ description: 'Number of moves until forced mate' }).exactOptional(),
  best: z
    .string()
    .meta({ description: 'Best move in UCI notation (only if played move was inaccurate)' })
    .exactOptional(),
  variation: z
    .string()
    .meta({ description: 'Best variation in SAN notation (only if played move was inaccurate)' })
    .exactOptional(),
  judgment: z
    .object({
      name: z.enum(['Inaccuracy', 'Mistake', 'Blunder']).exactOptional(),
      comment: z.string().exactOptional(),
    })
    .meta({ description: 'Judgment annotation (only if played move was inaccurate)' })
    .exactOptional(),
})

export type GameMoveAnalysisSchema = z.infer<typeof GameMoveAnalysisSchema>

export const GameJsonSchema = z.object({
  id: z.string(),
  rated: z.boolean(),
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: z.string(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  lastMoveAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: GameStatusNameSchema,
  source: z.string().exactOptional(),
  players: GamePlayersSchema,
  initialFen: z.string().exactOptional(),
  winner: GameColorSchema.exactOptional(),
  opening: GameOpeningSchema.exactOptional(),
  moves: z.string().exactOptional(),
  pgn: z.string().exactOptional(),
  daysPerTurn: z.int().exactOptional(),
  analysis: z.array(GameMoveAnalysisSchema).exactOptional(),
  arenaTour: z
    .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
    .meta({ description: 'The arena tournament the game is from' })
    .exactOptional(),
  swissTour: z
    .object({ id: z.string().exactOptional() })
    .meta({ description: 'The swiss tournament the game is from' })
    .exactOptional(),
  clock: z.object({ initial: z.int(), increment: z.int(), totalTime: z.int() }).exactOptional(),
  clocks: z.array(z.int()).exactOptional(),
  division: z
    .object({
      middle: z.int().meta({ description: 'Ply at which the middlegame begins' }).exactOptional(),
      end: z.int().meta({ description: 'Ply at which the endgame begins' }).exactOptional(),
    })
    .exactOptional(),
})

export type GameJsonSchema = z.infer<typeof GameJsonSchema>

export const SpectatorGameChatSchema = z.object({
  lines: z.array(z.object({ text: z.string(), user: z.string() })),
})

export type SpectatorGameChatSchema = z.infer<typeof SpectatorGameChatSchema>

export const GameStatusIdSchema = z.union([
  z.literal(10),
  z.literal(20),
  z.literal(25),
  z.literal(30),
  z.literal(31),
  z.literal(32),
  z.literal(33),
  z.literal(34),
  z.literal(35),
  z.literal(36),
  z.literal(37),
  z.literal(38),
  z.literal(39),
  z.literal(60),
])

export type GameStatusIdSchema = z.infer<typeof GameStatusIdSchema>

export const GameStreamGameSchema = z.object({
  id: z.string(),
  rated: z.boolean().exactOptional(),
  variant: VariantKeySchema.exactOptional(),
  speed: SpeedSchema.exactOptional(),
  perf: PerfTypeSchema.exactOptional(),
  createdAt: z.int().exactOptional(),
  status: GameStatusIdSchema.exactOptional(),
  statusName: GameStatusNameSchema.exactOptional(),
  clock: z
    .object({
      initial: z.int().exactOptional(),
      increment: z.int().exactOptional(),
      totalTime: z.int().exactOptional(),
    })
    .exactOptional(),
  players: z
    .object({
      white: z
        .object({
          userId: z.string().exactOptional(),
          rating: z.int().exactOptional(),
          provisional: z.boolean().exactOptional(),
        })
        .exactOptional(),
      black: z
        .object({
          userId: z.string().exactOptional(),
          rating: z.int().exactOptional(),
          provisional: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  winner: GameColorSchema.exactOptional(),
})

export type GameStreamGameSchema = z.infer<typeof GameStreamGameSchema>

export const GameStreamSchema = z.array(GameStreamGameSchema)

export type GameStreamSchema = z.infer<typeof GameStreamSchema>

export const GameSourceSchema = z.enum([
  'lobby',
  'friend',
  'ai',
  'api',
  'tournament',
  'position',
  'import',
  'importlive',
  'simul',
  'relay',
  'pool',
  'arena',
  'swiss',
])

export type GameSourceSchema = z.infer<typeof GameSourceSchema>

export const GameStatusSchema = z.object({ id: GameStatusIdSchema, name: GameStatusNameSchema })

export type GameStatusSchema = z.infer<typeof GameStatusSchema>

export const VariantSchema = z.object({
  key: VariantKeySchema,
  name: z.string(),
  short: z.string().exactOptional(),
})

export type VariantSchema = z.infer<typeof VariantSchema>

export const MoveStreamEntrySchema = z.xor([
  z.object({
    id: z.string(),
    variant: VariantSchema.exactOptional(),
    speed: SpeedSchema.exactOptional(),
    perf: PerfTypeSchema.exactOptional(),
    rated: z.boolean().exactOptional(),
    initialFen: z.string().exactOptional(),
    fen: z.string().exactOptional(),
    player: GameColorSchema.exactOptional(),
    turns: z.int().exactOptional(),
    startedAtTurn: z.int().exactOptional(),
    source: GameSourceSchema.exactOptional(),
    status: GameStatusSchema.exactOptional(),
    createdAt: z.int().exactOptional(),
    lastMove: z.string().exactOptional(),
    players: GamePlayersSchema.exactOptional(),
  }),
  z.object({ fen: z.string(), lm: z.string().exactOptional(), wc: z.int(), bc: z.int() }),
])

export type MoveStreamEntrySchema = z.infer<typeof MoveStreamEntrySchema>

export const MoveStreamSchema = z.array(MoveStreamEntrySchema)

export type MoveStreamSchema = z.infer<typeof MoveStreamSchema>

export const TvGameSchema = z.object({
  user: LightUserSchema,
  rating: z.int(),
  gameId: z.string(),
  color: GameColorSchema,
})

export type TvGameSchema = z.infer<typeof TvGameSchema>

export const TvFeedFeaturedSchema = z.object({
  t: z
    .literal('featured')
    .meta({
      description:
        'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    }),
  d: z
    .object({
      id: z.string().meta({ description: 'The game ID' }),
      orientation: GameColorSchema,
      players: z
        .array(
          z.object({
            color: GameColorSchema,
            user: LightUserSchema,
            rating: z.int(),
            seconds: z.int().meta({ description: "The player's remaining time in seconds" }),
          }),
        )
        .length(2),
      fen: z.string().meta({ description: 'The X-FEN of the current position' }),
    })
    .meta({ description: 'The data of the message' }),
})

export type TvFeedFeaturedSchema = z.infer<typeof TvFeedFeaturedSchema>

export const TvFeedFenSchema = z.object({
  t: z
    .literal('fen')
    .meta({
      description:
        'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    }),
  d: z
    .object({
      fen: z.string().meta({ description: 'The X-FEN of the current position' }),
      lm: z
        .string()
        .meta({
          description:
            'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
      wc: z.int().meta({ description: "White's clock in seconds" }),
      bc: z.int().meta({ description: "Black's clock in seconds" }),
    })
    .meta({ description: 'The data of the message' }),
})

export type TvFeedFenSchema = z.infer<typeof TvFeedFenSchema>

export const TvFeedSchema = z.xor([TvFeedFeaturedSchema, TvFeedFenSchema])

export type TvFeedSchema = z.infer<typeof TvFeedSchema>

export const ClockSchema = z.object({ limit: z.int(), increment: z.int() })

export type ClockSchema = z.infer<typeof ClockSchema>

export const ArenaStatusSchema = z
  .union([z.literal(10), z.literal(20), z.literal(30)])
  .meta({ description: '10: created, 20: started, 30: finished\n' })

export type ArenaStatusSchema = z.infer<typeof ArenaStatusSchema>

export const ArenaPerfSchema = z.object({
  key: PerfTypeSchema,
  name: z.string(),
  position: z.int(),
  icon: z.string().exactOptional(),
})

export type ArenaPerfSchema = z.infer<typeof ArenaPerfSchema>

export const ArenaRatingObjSchema = z.object({
  perf: PerfTypeSchema.exactOptional(),
  rating: z.int(),
})

export type ArenaRatingObjSchema = z.infer<typeof ArenaRatingObjSchema>

export const ArenaPositionSchema = z.xor([
  z.strictObject({ eco: z.string(), name: z.string(), fen: z.string(), url: z.url() }),
  z.strictObject({ name: z.literal('Custom position'), fen: z.string() }),
])

export type ArenaPositionSchema = z.infer<typeof ArenaPositionSchema>

export const ArenaTournamentSchema = z.object({
  id: z.string(),
  createdBy: z.string(),
  system: z.literal('arena'),
  minutes: z.int(),
  clock: ClockSchema,
  rated: z.boolean(),
  fullName: z.string(),
  nbPlayers: z.int(),
  variant: VariantSchema,
  startsAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  finishesAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  secondsToStart: z.int().exactOptional(),
  hasMaxRating: z.boolean().exactOptional(),
  maxRating: ArenaRatingObjSchema.exactOptional(),
  minRating: ArenaRatingObjSchema.exactOptional(),
  minRatedGames: z.object({ nb: z.int().exactOptional() }).exactOptional(),
  botsAllowed: z.boolean().exactOptional(),
  minAccountAgeInDays: z.int().exactOptional(),
  onlyTitled: z.boolean().exactOptional(),
  teamMember: z.string().exactOptional(),
  private: z.boolean().exactOptional(),
  position: ArenaPositionSchema.exactOptional(),
  schedule: z
    .object({ freq: z.string().exactOptional(), speed: z.string().exactOptional() })
    .exactOptional(),
  teamBattle: z
    .object({ teams: z.array(z.string()).exactOptional(), nbLeaders: z.int().exactOptional() })
    .exactOptional(),
  winner: LightUserSchema.exactOptional(),
})

export type ArenaTournamentSchema = z.infer<typeof ArenaTournamentSchema>

export const ArenaTournamentsSchema = z.object({
  created: z.array(ArenaTournamentSchema),
  started: z.array(ArenaTournamentSchema),
  finished: z.array(ArenaTournamentSchema),
})

export type ArenaTournamentsSchema = z.infer<typeof ArenaTournamentsSchema>

export const FromPositionFENSchema = z
  .string()
  .default('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
  .meta({
    description:
      'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
  })

export type FromPositionFENSchema = z.infer<typeof FromPositionFENSchema>

export const VerdictSchema = z.object({ condition: z.string(), verdict: z.string() })

export type VerdictSchema = z.infer<typeof VerdictSchema>

export const VerdictsSchema = z.object({ accepted: z.boolean(), list: z.array(VerdictSchema) })

export type VerdictsSchema = z.infer<typeof VerdictsSchema>

export const ArenaSheetSchema = z.object({ scores: z.string(), fire: z.boolean().exactOptional() })

export type ArenaSheetSchema = z.infer<typeof ArenaSheetSchema>

export const ArenaTournamentFullSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  rated: z.boolean().exactOptional(),
  spotlight: z.object({ headline: z.string().exactOptional() }).exactOptional(),
  berserkable: z.boolean().exactOptional(),
  onlyTitled: z.boolean().exactOptional(),
  clock: ClockSchema,
  minutes: z.int().exactOptional(),
  createdBy: z.string().exactOptional(),
  system: z.string().exactOptional(),
  secondsToStart: z.int().exactOptional(),
  secondsToFinish: z.int().exactOptional(),
  isFinished: z.boolean().exactOptional(),
  isRecentlyFinished: z.boolean().exactOptional(),
  pairingsClosed: z.boolean().exactOptional(),
  startsAt: z.string().exactOptional(),
  nbPlayers: z.int(),
  verdicts: VerdictsSchema.exactOptional(),
  quote: z
    .object({ text: z.string().exactOptional(), author: z.string().exactOptional() })
    .meta({ description: 'The quote displayed on the tournament page' })
    .exactOptional(),
  greatPlayer: z
    .object({ name: z.string().exactOptional(), url: z.url().exactOptional() })
    .exactOptional(),
  allowList: z
    .array(z.string())
    .meta({ description: 'List of usernames allowed to join the tournament' })
    .exactOptional(),
  hasMaxRating: z.boolean().exactOptional(),
  maxRating: ArenaRatingObjSchema.exactOptional(),
  minRating: ArenaRatingObjSchema.exactOptional(),
  minRatedGames: z.object({ nb: z.int().exactOptional() }).exactOptional(),
  botsAllowed: z.boolean().exactOptional(),
  minAccountAgeInDays: z.int().exactOptional(),
  perf: z.object({ icon: z.string(), key: z.string(), name: z.string() }).exactOptional(),
  schedule: z.object({ freq: z.string(), speed: z.string() }).exactOptional(),
  description: z.string().exactOptional(),
  variant: z.string().exactOptional(),
  duels: z
    .array(
      z.object({
        id: z.string().exactOptional(),
        p: z
          .array(
            z.object({
              n: z.string().exactOptional(),
              r: z.int().exactOptional(),
              k: z.int().exactOptional(),
            }),
          )
          .length(2)
          .exactOptional(),
      }),
    )
    .exactOptional(),
  standing: z
    .object({
      page: z.int().exactOptional(),
      players: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            title: TitleSchema.exactOptional(),
            patron: PatronSchema.exactOptional(),
            patronColor: PatronColorSchema.exactOptional(),
            flair: FlairSchema.exactOptional(),
            rank: z.int().exactOptional(),
            rating: z.int().exactOptional(),
            score: z.int().exactOptional(),
            sheet: ArenaSheetSchema.exactOptional(),
            realName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  featured: z
    .object({
      id: z.string().exactOptional(),
      fen: z.string().exactOptional(),
      orientation: z.string().exactOptional(),
      color: z.string().exactOptional(),
      lastMove: z.string().exactOptional(),
      white: z
        .object({
          name: z.string().exactOptional(),
          id: z.string().exactOptional(),
          rank: z.int().exactOptional(),
          rating: z.int().exactOptional(),
        })
        .exactOptional(),
      black: z
        .object({
          name: z.string().exactOptional(),
          id: z.string().exactOptional(),
          rank: z.int().exactOptional(),
          rating: z.int().exactOptional(),
        })
        .exactOptional(),
      c: z
        .object({
          white: z.int().meta({ description: "white's clock in seconds" }).exactOptional(),
          black: z.int().meta({ description: "black's clock in seconds" }).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  podium: z
    .array(
      z.object({
        name: z.string().exactOptional(),
        title: TitleSchema.exactOptional(),
        patron: PatronSchema.exactOptional(),
        patronColor: PatronColorSchema.exactOptional(),
        flair: FlairSchema.exactOptional(),
        rank: z.int().exactOptional(),
        rating: z.int().exactOptional(),
        score: z.int().exactOptional(),
        nb: z
          .object({
            game: z.int().exactOptional(),
            berserk: z.int().exactOptional(),
            win: z.int().exactOptional(),
          })
          .exactOptional(),
        performance: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  stats: z
    .object({
      games: z.int(),
      moves: z.int(),
      whiteWins: z.int(),
      blackWins: z.int(),
      draws: z.int(),
      berserks: z.int(),
      averageRating: z.int(),
    })
    .exactOptional(),
  myUsername: z.string().exactOptional(),
})

export type ArenaTournamentFullSchema = z.infer<typeof ArenaTournamentFullSchema>

export const ErrorSchema = z.object({
  error: z.string().meta({ description: 'The cause of the error.' }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ArenaTournamentPlayerSchema = z.object({
  games: z.int(),
  score: z.int(),
  rank: z.int(),
  performance: z.int().exactOptional(),
})

export type ArenaTournamentPlayerSchema = z.infer<typeof ArenaTournamentPlayerSchema>

export const ArenaTournamentPlayedSchema = z.object({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export type ArenaTournamentPlayedSchema = z.infer<typeof ArenaTournamentPlayedSchema>

export const SwissFromPositionFENSchema = z
  .string()
  .default('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
  .meta({
    description:
      'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
  })

export type SwissFromPositionFENSchema = z.infer<typeof SwissFromPositionFENSchema>

export const SwissStatusSchema = z
  .enum(['created', 'started', 'finished'])
  .meta({ description: 'The current state of the swiss tournament' })

export type SwissStatusSchema = z.infer<typeof SwissStatusSchema>

export const SwissTournamentSchema = z.object({
  id: z.string(),
  createdBy: z.string(),
  startsAt: z.string(),
  name: z.string(),
  clock: z.object({ limit: z.number(), increment: z.number() }),
  variant: z.string(),
  round: z.number(),
  nbRounds: z.number(),
  nbPlayers: z.number(),
  nbOngoing: z.number(),
  status: SwissStatusSchema,
  stats: z
    .object({
      games: z.number(),
      whiteWins: z.number(),
      blackWins: z.number(),
      draws: z.number(),
      byes: z.number(),
      absences: z.number(),
      averageRating: z.number(),
    })
    .exactOptional(),
  rated: z.boolean(),
  verdicts: VerdictsSchema,
  nextRound: z
    .object({
      at: z.iso.datetime({ offset: true }).exactOptional(),
      in: z
        .int()
        .meta({ description: 'The number of seconds until the next round starts.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SwissTournamentSchema = z.infer<typeof SwissTournamentSchema>

export const SwissUnauthorisedEditSchema = z.object({ error: z.string().exactOptional() })

export type SwissUnauthorisedEditSchema = z.infer<typeof SwissUnauthorisedEditSchema>

export const StudyPgnSchema = z.string()

export type StudyPgnSchema = z.infer<typeof StudyPgnSchema>

export const StudyUserSelectionSchema = z.enum([
  'nobody',
  'owner',
  'contributor',
  'member',
  'everyone',
])

export type StudyUserSelectionSchema = z.infer<typeof StudyUserSelectionSchema>

export const StudyImportPgnChaptersSchema = z.object({
  chapters: z
    .array(
      z.object({
        id: z.string().meta({ description: 'The chapter ID' }).exactOptional(),
        name: z.string().meta({ description: 'The chapter name' }).exactOptional(),
        players: z
          .array(
            z.object({
              name: z.string().nullable().meta({ description: 'The player name' }).exactOptional(),
              rating: z.int().meta({ description: 'The player rating' }).exactOptional(),
            }),
          )
          .length(2)
          .exactOptional(),
        status: z.string().meta({ description: 'The chapter status' }).exactOptional(),
      }),
    )
    .exactOptional(),
  error: z
    .string()
    .nullable()
    .meta({ description: 'An error message, if some of the games could not be imported.' })
    .exactOptional(),
})

export type StudyImportPgnChaptersSchema = z.infer<typeof StudyImportPgnChaptersSchema>

export const StudyMetadataSchema = z.object({
  id: z.string().meta({ description: 'The study ID' }),
  name: z.string().meta({ description: 'The study name' }),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The study creation date' }),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The study last update date' }),
  topics: z
    .array(z.string())
    .meta({ description: 'The list of topics for the study' })
    .exactOptional(),
})

export type StudyMetadataSchema = z.infer<typeof StudyMetadataSchema>

export const FideTimeControlSchema = z
  .enum(['standard', 'rapid', 'blitz'])
  .meta({ description: 'FIDE rating category\n' })

export type FideTimeControlSchema = z.infer<typeof FideTimeControlSchema>

export const BroadcastTourInfoSchema = z
  .object({
    format: z
      .string()
      .max(80)
      .meta({
        description: 'Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n',
      })
      .exactOptional(),
    tc: z
      .string()
      .meta({
        description: 'Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n',
      })
      .exactOptional(),
    fideTC: FideTimeControlSchema.exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
      })
      .exactOptional(),
    location: z.string().max(80).meta({ description: 'Tournament location' }).exactOptional(),
    players: z
      .string()
      .max(120)
      .meta({ description: 'Mentioning up to 4 of the best players participating.\n' })
      .exactOptional(),
    website: z
      .url()
      .meta({ description: 'Official website. External website URL' })
      .exactOptional(),
    standings: z
      .url()
      .meta({
        description:
          'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
      })
      .exactOptional(),
    regulations: z
      .url()
      .meta({ description: 'External URL to the official tournament regulations.\n' })
      .exactOptional(),
  })
  .meta({ description: 'Additional display information about the tournament' })

export type BroadcastTourInfoSchema = z.infer<typeof BroadcastTourInfoSchema>

export const BroadcastTourSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.int(),
  dates: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .min(1)
    .max(2)
    .meta({
      description: 'Start and end dates of the tournament, as Unix timestamps in milliseconds',
    })
    .exactOptional(),
  info: BroadcastTourInfoSchema.exactOptional(),
  tier: z
    .int()
    .meta({ description: 'Used to designate featured tournaments on Lichess' })
    .exactOptional(),
  image: z.url().exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
    })
    .exactOptional(),
  teamTable: z.boolean().exactOptional(),
  showTeamScores: z.boolean().exactOptional(),
  url: z.url(),
  communityOwner: LightUserSchema.exactOptional(),
})

export type BroadcastTourSchema = z.infer<typeof BroadcastTourSchema>

export const BroadcastCustomPointsSchema = z.number().min(0).max(10)

export type BroadcastCustomPointsSchema = z.infer<typeof BroadcastCustomPointsSchema>

export const BroadcastCustomPointsPerColorSchema = z.object({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export type BroadcastCustomPointsPerColorSchema = z.infer<
  typeof BroadcastCustomPointsPerColorSchema
>

export const BroadcastCustomScoringSchema = z
  .object({
    white: BroadcastCustomPointsPerColorSchema,
    black: BroadcastCustomPointsPerColorSchema,
  })
  .meta({ description: 'Scoring overrides for wins or draws.' })

export type BroadcastCustomScoringSchema = z.infer<typeof BroadcastCustomScoringSchema>

export const BroadcastRoundInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ongoing: z.boolean().exactOptional(),
  startsAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  startsAfterPrevious: z
    .boolean()
    .meta({
      description:
        'The start date/time is unknown and the round will start automatically when the previous round completes',
    })
    .exactOptional(),
  finishedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  finished: z
    .boolean()
    .meta({ description: 'Use finishedAt instead', deprecated: true })
    .exactOptional(),
  url: z.url(),
  rated: z
    .boolean()
    .meta({ description: 'Whether the round is used for rating calculations' })
    .exactOptional(),
  customScoring: BroadcastCustomScoringSchema.exactOptional(),
})

export type BroadcastRoundInfoSchema = z.infer<typeof BroadcastRoundInfoSchema>

export const BroadcastPhotosSchema = z
  .record(
    z.string(),
    z.object({
      small: z.string().meta({ description: 'URL of a small (100x100) thumbnail of the photo' }),
      medium: z.string().meta({ description: 'URL of a medium (500x500) version of the photo' }),
      credit: z
        .string()
        .meta({ description: 'If set, then you should make it appear next to the photo' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Photos of players, when available. The object keys are FIDE IDs' })

export type BroadcastPhotosSchema = z.infer<typeof BroadcastPhotosSchema>

export const BroadcastWithRoundsSchema = z.object({
  tour: BroadcastTourSchema,
  group: z.string().exactOptional(),
  rounds: z.array(BroadcastRoundInfoSchema),
  defaultRoundId: z.string().exactOptional(),
  photos: BroadcastPhotosSchema.exactOptional(),
})

export type BroadcastWithRoundsSchema = z.infer<typeof BroadcastWithRoundsSchema>

export const BroadcastWithLastRoundSchema = z.object({
  group: z.string().exactOptional(),
  tour: BroadcastTourSchema.exactOptional(),
  round: BroadcastRoundInfoSchema.exactOptional(),
})

export type BroadcastWithLastRoundSchema = z.infer<typeof BroadcastWithLastRoundSchema>

export const BroadcastTopSchema = z.object({
  active: z.array(BroadcastWithLastRoundSchema).exactOptional(),
  upcoming: z
    .array(BroadcastWithLastRoundSchema)
    .length(0)
    .meta({ deprecated: true })
    .exactOptional(),
  past: z
    .object({
      currentPage: z.int().exactOptional(),
      maxPerPage: z.int().exactOptional(),
      currentPageResults: z.array(BroadcastWithLastRoundSchema).exactOptional(),
      previousPage: z.int().nullable().exactOptional(),
      nextPage: z.int().nullable().exactOptional(),
    })
    .exactOptional(),
})

export type BroadcastTopSchema = z.infer<typeof BroadcastTopSchema>

export const BroadcastByUserSchema = z.object({ tour: BroadcastTourSchema })

export type BroadcastByUserSchema = z.infer<typeof BroadcastByUserSchema>

export const BroadcastTiebreakExtendedCodeSchema = z
  .enum([
    'AOB',
    'APPO',
    'APRO',
    'ARO',
    'ARO-C1',
    'ARO-C2',
    'ARO-M1',
    'ARO-M2',
    'BH',
    'BH-C1',
    'BH-C2',
    'BH-M1',
    'BH-M2',
    'BPG',
    'BWG',
    'DE',
    'FB',
    'FB-C1',
    'FB-C2',
    'FB-M1',
    'FB-M2',
    'KS',
    'PS',
    'PS-C1',
    'PS-C2',
    'PS-M1',
    'PS-M2',
    'PTP',
    'SB',
    'SB-C1',
    'SB-C2',
    'SB-M1',
    'SB-M2',
    'TPR',
    'WON',
  ])
  .meta({ description: 'Extended tiebreak code' })

export type BroadcastTiebreakExtendedCodeSchema = z.infer<
  typeof BroadcastTiebreakExtendedCodeSchema
>

export const BroadcastFormSchema = z.object({
  name: z
    .string()
    .min(3)
    .max(80)
    .meta({ description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n' }),
  info: BroadcastTourInfoSchema.exactOptional(),
  markdown: z
    .string()
    .max(20000)
    .meta({ description: 'Optional long description of the broadcast. Markdown is supported.\n' })
    .exactOptional(),
  showScores: z
    .boolean()
    .default(false)
    .meta({ description: 'Show players scores based on game results\n' })
    .exactOptional(),
  showRatingDiffs: z
    .boolean()
    .default(false)
    .meta({ description: "Show player's rating diffs\n" })
    .exactOptional(),
  teamTable: z
    .boolean()
    .default(false)
    .meta({ description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n' })
    .exactOptional(),
  visibility: z
    .enum(['public', 'unlisted', 'private'])
    .default('public')
    .meta({
      description:
        'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
    })
    .exactOptional(),
  players: z
    .string()
    .meta({
      description:
        'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
    })
    .exactOptional(),
  teams: z
    .string()
    .meta({
      description:
        'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
    })
    .exactOptional(),
  tier: z
    .union([z.literal(3), z.literal(4), z.literal(5)])
    .meta({
      description:
        'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
    })
    .exactOptional(),
  tiebreaks: z.array(BroadcastTiebreakExtendedCodeSchema).max(5).exactOptional(),
  grouping: z
    .object({
      info: z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the group', examples: ['Chess Olympiad | Open'] })
            .exactOptional(),
          tours: z
            .string()
            .meta({
              description: 'A linebreak separated list of tournament IDs to group together.\n',
              examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      scoreGroups: z
        .array(
          z
            .string()
            .meta({
              description:
                'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
              examples: ['wYigbpXq,M5YHvpOX'],
            }),
        )
        .max(10)
        .meta({
          description:
            "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
        })
        .exactOptional(),
    })
    .meta({ description: 'Group this broadcast along with others\n' })
    .exactOptional(),
})

export type BroadcastFormSchema = z.infer<typeof BroadcastFormSchema>

export const BroadcastGroupTourSchema = z.object({
  id: z.string(),
  name: z.string(),
  active: z.boolean(),
  live: z.boolean(),
})

export type BroadcastGroupTourSchema = z.infer<typeof BroadcastGroupTourSchema>

export const BroadcastGroupSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  tours: z.array(BroadcastGroupTourSchema),
})

export type BroadcastGroupSchema = z.infer<typeof BroadcastGroupSchema>

export const BroadcastWithRoundsAndFullGroupSchema = z.object({
  tour: BroadcastTourSchema,
  group: BroadcastGroupSchema.exactOptional(),
  rounds: z.array(BroadcastRoundInfoSchema),
  defaultRoundId: z.string().exactOptional(),
  photos: BroadcastPhotosSchema.exactOptional(),
})

export type BroadcastWithRoundsAndFullGroupSchema = z.infer<
  typeof BroadcastWithRoundsAndFullGroupSchema
>

export const BroadcastPlayerWithFedSchema = z.object({
  name: z.string(),
  title: TitleSchema.exactOptional(),
  rating: z.int().exactOptional(),
  fideId: z.int().exactOptional(),
  team: z.string().exactOptional(),
  fed: z.string().exactOptional(),
})

export type BroadcastPlayerWithFedSchema = z.infer<typeof BroadcastPlayerWithFedSchema>

export const StatByFideTCSchema = z.object({
  standard: z.int().exactOptional(),
  rapid: z.int().exactOptional(),
  blitz: z.int().exactOptional(),
})

export type StatByFideTCSchema = z.infer<typeof StatByFideTCSchema>

export const BroadcastPlayerPerformanceSchema = z.record(
  z.string(),
  z.object({ rating: z.int(), isUncertain: z.boolean() }),
)

export type BroadcastPlayerPerformanceSchema = z.infer<typeof BroadcastPlayerPerformanceSchema>

export const BroadcastPlayerTiebreakSchema = z.object({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: z.string(),
  points: z.number(),
})

export type BroadcastPlayerTiebreakSchema = z.infer<typeof BroadcastPlayerTiebreakSchema>

export const BroadcastPlayerEntrySchema = z.intersection(
  BroadcastPlayerWithFedSchema,
  z.object({
    score: z.number().exactOptional(),
    played: z.int().exactOptional(),
    ratingDiffs: StatByFideTCSchema.meta({
      description: 'Rating differences by FIDE time control.\n',
    }).exactOptional(),
    ratingsMap: StatByFideTCSchema.meta({
      description: "Player's ratings at the time of the tournament.\n",
    }).exactOptional(),
    performances: BroadcastPlayerPerformanceSchema.meta({
      description: 'Performance ratings by FIDE time control.\n',
    }).exactOptional(),
    tiebreaks: z.array(BroadcastPlayerTiebreakSchema).max(5).exactOptional(),
    rank: z.int().min(1).exactOptional(),
  }),
)

export type BroadcastPlayerEntrySchema = z.infer<typeof BroadcastPlayerEntrySchema>

export const BroadcastPointStrSchema = z.enum(['1', '1/2', '0'])

export type BroadcastPointStrSchema = z.infer<typeof BroadcastPointStrSchema>

export const BroadcastGameEntrySchema = z.object({
  round: z.string().meta({ description: 'ID of the round' }),
  id: z.string().meta({ description: 'The game ID. Analogous to chapterId.' }),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  points: BroadcastPointStrSchema.exactOptional(),
  customPoints: BroadcastCustomPointsSchema.exactOptional(),
  ratingDiff: z
    .int()
    .meta({ description: 'The change in rating for the player as a result of this game' })
    .exactOptional(),
  fideTC: FideTimeControlSchema,
  ongoing: z.boolean().exactOptional(),
})

export type BroadcastGameEntrySchema = z.infer<typeof BroadcastGameEntrySchema>

export const BroadcastPlayerEntryWithFideAndGamesSchema = z.intersection(
  BroadcastPlayerEntrySchema,
  z.object({
    fide: z
      .object({
        year: z.int().meta({ description: 'Year of birth' }).exactOptional(),
        ratings: StatByFideTCSchema.meta({
          description: "Player's current ratings from the latest FIDE rating list.",
        }).exactOptional(),
      })
      .exactOptional(),
    games: z
      .array(BroadcastGameEntrySchema)
      .meta({ description: 'List of games played by the player in the broadcast tournament' })
      .exactOptional(),
  }),
)

export type BroadcastPlayerEntryWithFideAndGamesSchema = z.infer<
  typeof BroadcastPlayerEntryWithFideAndGamesSchema
>

export const BroadcastTeamPOVMatchEntrySchema = z.object({
  roundId: z.string(),
  opponent: z.string().meta({ description: 'The name of the opposing team' }),
  mp: z.number().meta({ description: 'Match points scored in this match' }).exactOptional(),
  gp: z.number().meta({ description: 'Game points scored in this match' }).exactOptional(),
  points: BroadcastPointStrSchema.exactOptional(),
})

export type BroadcastTeamPOVMatchEntrySchema = z.infer<typeof BroadcastTeamPOVMatchEntrySchema>

export const BroadcastTeamLeaderboardEntrySchema = z.object({
  name: z.string().meta({ description: 'The name of the team' }),
  mp: z.number().meta({ description: 'Total match points scored' }),
  gp: z.number().meta({ description: 'Total game points scored' }),
  averageRating: z
    .int()
    .meta({ description: "The average rating of the team's players" })
    .exactOptional(),
  matches: z.array(BroadcastTeamPOVMatchEntrySchema),
  players: z
    .array(BroadcastPlayerEntrySchema)
    .meta({ description: 'Players who have played for the team and their overall score' }),
})

export type BroadcastTeamLeaderboardEntrySchema = z.infer<
  typeof BroadcastTeamLeaderboardEntrySchema
>

export const BroadcastRoundFormNameSchema = z
  .string()
  .min(3)
  .max(80)
  .meta({ description: 'Name of the broadcast round.\nExample: `Round 1`\n' })

export type BroadcastRoundFormNameSchema = z.infer<typeof BroadcastRoundFormNameSchema>

export const BroadcastRoundFormSchema = z.intersection(
  z.xor([
    z.object({ name: BroadcastRoundFormNameSchema }),
    z.object({
      name: BroadcastRoundFormNameSchema,
      syncUrl: z
        .url()
        .meta({
          description:
            'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
        }),
      onlyRound: z
        .int()
        .min(1)
        .max(999)
        .meta({
          description:
            'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
        })
        .exactOptional(),
      slices: z
        .string()
        .meta({
          description:
            'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
        })
        .exactOptional(),
    }),
    z.object({
      name: BroadcastRoundFormNameSchema,
      syncUrls: z
        .string()
        .meta({
          description:
            'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
        }),
      onlyRound: z
        .int()
        .min(1)
        .max(999)
        .meta({
          description:
            'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
        })
        .exactOptional(),
      slices: z
        .string()
        .meta({
          description:
            'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
        })
        .exactOptional(),
    }),
    z.object({
      name: BroadcastRoundFormNameSchema,
      syncIds: z
        .string()
        .meta({
          description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
        }),
    }),
    z.object({
      name: BroadcastRoundFormNameSchema,
      syncUsers: z
        .string()
        .meta({ description: 'Up to 100 Lichess usernames, separated by spaces\n' }),
    }),
  ]),
  z.object({
    syncSource: z
      .enum(['push', 'url', 'urls', 'ids', 'users'])
      .default('push')
      .meta({ description: 'Where the games come from.\n' })
      .exactOptional(),
    startsAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1356998400070n))
      .meta({
        description:
          'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
      })
      .exactOptional(),
    startsAfterPrevious: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The start date is unknown, and the round will start automatically when the previous round completes.\n',
      })
      .exactOptional(),
    delay: z
      .int()
      .min(0)
      .max(3600)
      .meta({
        description:
          "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
      })
      .exactOptional(),
    status: z
      .enum(['new', 'started', 'finished'])
      .default('new')
      .meta({
        description:
          'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
      })
      .exactOptional(),
    rated: z
      .boolean()
      .default(true)
      .meta({ description: "Whether the round is used when calculating players' rating changes." })
      .exactOptional(),
    customScoring: BroadcastCustomScoringSchema.exactOptional(),
    teamCustomScoring: BroadcastCustomPointsPerColorSchema.meta({
      description: 'Scoring overrides for a team match win or draw.\n',
    }).exactOptional(),
    period: z
      .int()
      .min(2)
      .max(60)
      .meta({ description: '(Only for Admins) Waiting time for each poll.\n' })
      .exactOptional(),
  }),
)

export type BroadcastRoundFormSchema = z.infer<typeof BroadcastRoundFormSchema>

export const BroadcastRoundStudyInfoSchema = z.object({
  writeable: z
    .boolean()
    .meta({
      description: 'Whether the currently authenticated user has permission to update the study',
    })
    .exactOptional(),
  features: z
    .object({
      chat: z
        .boolean()
        .meta({ description: 'Whether chat is enabled for the currently authenticated user' })
        .exactOptional(),
      computer: z
        .boolean()
        .meta({
          description: 'Whether engine analysis is enabled for the currently authenticated user',
        })
        .exactOptional(),
      explorer: z
        .boolean()
        .meta({
          description:
            'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type BroadcastRoundStudyInfoSchema = z.infer<typeof BroadcastRoundStudyInfoSchema>

export const BroadcastRoundNewSchema = z.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastRoundNewSchema = z.infer<typeof BroadcastRoundNewSchema>

export const BroadcastRoundGameSchema = z.object({
  id: z.string(),
  name: z.string(),
  fen: z.string().exactOptional(),
  players: z
    .array(
      z.object({
        name: z.string().exactOptional(),
        title: TitleSchema.exactOptional(),
        rating: z.int().exactOptional(),
        fideId: z.int().exactOptional(),
        fed: z.string().exactOptional(),
        clock: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  lastMove: z.string().exactOptional(),
  check: z.enum(['+', '#']).exactOptional(),
  thinkTime: z.int().exactOptional(),
  status: z
    .enum(['*', '1-0', '0-1', '½-½'])
    .meta({ description: 'The result of the game' })
    .exactOptional(),
})

export type BroadcastRoundGameSchema = z.infer<typeof BroadcastRoundGameSchema>

export const BroadcastRoundSchema = z.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: z.array(BroadcastRoundGameSchema),
  group: BroadcastGroupSchema.exactOptional(),
  isSubscribed: z
    .boolean()
    .meta({
      description: 'Indicates if the user making the request is subscribed to the broadcast',
    })
    .exactOptional(),
  photos: BroadcastPhotosSchema,
})

export type BroadcastRoundSchema = z.infer<typeof BroadcastRoundSchema>

export const BroadcastPgnPushTagsSchema = z.record(z.string(), z.string())

export type BroadcastPgnPushTagsSchema = z.infer<typeof BroadcastPgnPushTagsSchema>

export const BroadcastPgnPushSchema = z.object({
  games: z.array(
    z.object({
      tags: BroadcastPgnPushTagsSchema,
      moves: z.int().exactOptional(),
      error: z.string().exactOptional(),
    }),
  ),
})

export type BroadcastPgnPushSchema = z.infer<typeof BroadcastPgnPushSchema>

export const BroadcastPgnSchema = z.string()

export type BroadcastPgnSchema = z.infer<typeof BroadcastPgnSchema>

export const BroadcastMyRoundSchema = z.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastMyRoundSchema = z.infer<typeof BroadcastMyRoundSchema>

export const FIDEPlayerPhotoSchema = z.object({
  small: z.string().meta({ description: 'URL of a small (100x100) thumbnail of the photo' }),
  medium: z.string().meta({ description: 'URL of a medium (500x500) version of the photo' }),
  credit: z
    .string()
    .meta({ description: 'If set, then you should make it appear next to the photo' })
    .exactOptional(),
})

export type FIDEPlayerPhotoSchema = z.infer<typeof FIDEPlayerPhotoSchema>

export const FIDEPlayerSchema = z.object({
  id: z.int(),
  name: z.string(),
  title: TitleSchema.exactOptional(),
  federation: z.string(),
  year: z.int().nullable().exactOptional(),
  inactive: z.int().exactOptional(),
  standard: z.int().exactOptional(),
  rapid: z.int().exactOptional(),
  blitz: z.int().exactOptional(),
  gender: z
    .enum(['M', 'F'])
    .meta({ description: 'FIDE uses mandatory binary gender.' })
    .exactOptional(),
  photo: FIDEPlayerPhotoSchema.exactOptional(),
})

export type FIDEPlayerSchema = z.infer<typeof FIDEPlayerSchema>

export const FIDEPlayerRatingsSchema = z
  .object({ standard: z.array(z.number()), rapid: z.array(z.number()), blitz: z.array(z.number()) })
  .meta({
    description:
      "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
  })

export type FIDEPlayerRatingsSchema = z.infer<typeof FIDEPlayerRatingsSchema>

export const SimulSchema = z.object({
  id: z.string(),
  host: z.intersection(
    LightUserSchema,
    z.object({
      rating: z.int().exactOptional(),
      provisional: z.boolean().exactOptional(),
      gameId: z.string().exactOptional(),
      online: z.boolean().exactOptional(),
    }),
  ),
  name: z.string(),
  fullName: z.string(),
  variants: z.array(
    z.object({
      key: VariantKeySchema.exactOptional(),
      icon: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  ),
  isCreated: z.boolean(),
  isFinished: z.boolean(),
  isRunning: z.boolean(),
  text: z.string().exactOptional(),
  estimatedStartAt: z.int().exactOptional(),
  startedAt: z.int().exactOptional(),
  finishedAt: z.int().exactOptional(),
  nbApplicants: z.int(),
  nbPairings: z.int(),
})

export type SimulSchema = z.infer<typeof SimulSchema>

export const TeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().exactOptional(),
  flair: FlairSchema.exactOptional(),
  leader: LightUserSchema.exactOptional(),
  leaders: z.array(LightUserSchema).exactOptional(),
  nbMembers: z.int().exactOptional(),
  open: z.boolean().exactOptional(),
  joined: z.boolean().exactOptional(),
  requested: z.boolean().exactOptional(),
})

export type TeamSchema = z.infer<typeof TeamSchema>

export const TeamPaginatorJsonSchema = z.object({
  currentPage: z.int(),
  maxPerPage: z.int(),
  currentPageResults: z.array(TeamSchema),
  previousPage: z.int().nullable(),
  nextPage: z.int().nullable(),
  nbResults: z.int(),
  nbPages: z.int(),
})

export type TeamPaginatorJsonSchema = z.infer<typeof TeamPaginatorJsonSchema>

export const ArenaStatusNameSchema = z
  .enum(['created', 'started', 'finished'])
  .meta({ description: 'The current state of the arena tournament' })

export type ArenaStatusNameSchema = z.infer<typeof ArenaStatusNameSchema>

export const TeamRequestSchema = z.object({
  teamId: z.string(),
  userId: z.string(),
  date: z.int(),
  message: z.string().exactOptional(),
})

export type TeamRequestSchema = z.infer<typeof TeamRequestSchema>

export const TeamRequestWithUserSchema = z.object({ request: TeamRequestSchema, user: UserSchema })

export type TeamRequestWithUserSchema = z.infer<typeof TeamRequestWithUserSchema>

export const LightTeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  flair: FlairSchema.exactOptional(),
})

export type LightTeamSchema = z.infer<typeof LightTeamSchema>

export const TeamUpdateSchema = z.object({
  msg: z.object({
    id: z.string(),
    date: z.int(),
    sender: LightUserSchema,
    team: LightTeamSchema.exactOptional(),
    text: z.string(),
  }),
  seen: z.boolean(),
})

export type TeamUpdateSchema = z.infer<typeof TeamUpdateSchema>

export const TeamUpdatesPagerSchema = z.object({
  currentPage: z.int(),
  maxPerPage: z.int(),
  currentPageResults: z.array(TeamUpdateSchema),
  previousPage: z.int().nullable(),
  nextPage: z.int().nullable(),
  nbResults: z.int(),
  nbPages: z.int(),
})

export type TeamUpdatesPagerSchema = z.infer<typeof TeamUpdatesPagerSchema>

export const TeamUpdatesByTeamSchema = z.array(
  z.object({ team: LightTeamSchema, last: z.number(), unread: z.int() }),
)

export type TeamUpdatesByTeamSchema = z.infer<typeof TeamUpdatesByTeamSchema>

export const TeamUpdatesSchema = z.object({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesSchema = z.infer<typeof TeamUpdatesSchema>

export const TeamUpdatesOfTeamSchema = z.object({
  team: LightTeamSchema,
  subscribed: z.boolean(),
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesOfTeamSchema = z.infer<typeof TeamUpdatesOfTeamSchema>

export const CrosstableSchema = z.object({
  users: z.record(z.string(), z.number()),
  nbGames: z.int(),
})

export type CrosstableSchema = z.infer<typeof CrosstableSchema>

export const LightUserOnlineSchema = z.intersection(
  LightUserSchema,
  z.object({ online: z.boolean().exactOptional() }),
)

export type LightUserOnlineSchema = z.infer<typeof LightUserOnlineSchema>

export const UserNoteSchema = z.object({
  from: LightUserSchema.exactOptional(),
  to: LightUserSchema.exactOptional(),
  text: z.string().exactOptional(),
  date: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type UserNoteSchema = z.infer<typeof UserNoteSchema>

export const GameEventOpponentSchema = z.xor([
  z.object({
    id: z.string(),
    username: z.string(),
    rating: z.int(),
    ratingDiff: z.int().exactOptional(),
  }),
  z.object({
    id: z.null(),
    username: z.string(),
    ai: z
      .int()
      .meta({
        description: 'AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.',
      }),
  }),
])

export type GameEventOpponentSchema = z.infer<typeof GameEventOpponentSchema>

export const GameCompatSchema = z.object({
  bot: z.boolean().meta({ description: 'Compatible with Bot API' }).exactOptional(),
  board: z.boolean().meta({ description: 'Compatible with Board API' }).exactOptional(),
})

export type GameCompatSchema = z.infer<typeof GameCompatSchema>

export const GameEventInfoSchema = z.object({
  fullId: z.string(),
  gameId: z.string(),
  fen: z.string().exactOptional(),
  color: GameColorSchema.exactOptional(),
  lastMove: z.string().exactOptional(),
  source: GameSourceSchema.exactOptional(),
  status: GameStatusSchema.exactOptional(),
  variant: VariantSchema.exactOptional(),
  speed: SpeedSchema.exactOptional(),
  perf: z.string().exactOptional(),
  rating: z.int().exactOptional(),
  rated: z.boolean().exactOptional(),
  hasMoved: z.boolean().exactOptional(),
  opponent: GameEventOpponentSchema.exactOptional(),
  isMyTurn: z.boolean().exactOptional(),
  secondsLeft: z.int().exactOptional(),
  winner: GameColorSchema.exactOptional(),
  ratingDiff: z.int().exactOptional(),
  compat: GameCompatSchema.exactOptional(),
  id: z.string().exactOptional(),
  tournamentId: z.string().exactOptional(),
})

export type GameEventInfoSchema = z.infer<typeof GameEventInfoSchema>

export const GameStartEventSchema = z.object({
  type: z.literal('gameStart'),
  game: GameEventInfoSchema,
})

export type GameStartEventSchema = z.infer<typeof GameStartEventSchema>

export const GameFinishEventSchema = z.object({
  type: z.literal('gameFinish'),
  game: GameEventInfoSchema,
})

export type GameFinishEventSchema = z.infer<typeof GameFinishEventSchema>

export const ChallengeStatusSchema = z.enum([
  'created',
  'offline',
  'canceled',
  'declined',
  'accepted',
])

export type ChallengeStatusSchema = z.infer<typeof ChallengeStatusSchema>

export const ChallengeUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  rating: z.int().exactOptional(),
  title: TitleSchema.exactOptional(),
  flair: FlairSchema.exactOptional(),
  patron: PatronSchema.exactOptional(),
  patronColor: PatronColorSchema.exactOptional(),
  provisional: z.boolean().exactOptional(),
  online: z.boolean().exactOptional(),
  lag: z.int().exactOptional(),
})

export type ChallengeUserSchema = z.infer<typeof ChallengeUserSchema>

export const TimeControlSchema = z.xor([
  z.strictObject({
    type: z.literal('clock'),
    limit: z.int().exactOptional(),
    increment: z.int().exactOptional(),
    show: z.string().exactOptional(),
  }),
  z.strictObject({ type: z.literal('correspondence'), daysPerTurn: z.int().exactOptional() }),
  z.strictObject({ type: z.literal('unlimited') }),
])

export type TimeControlSchema = z.infer<typeof TimeControlSchema>

export const ChallengeColorSchema = z.enum(['white', 'black', 'random'])

export type ChallengeColorSchema = z.infer<typeof ChallengeColorSchema>

export const ChallengeJsonSchema = z.object({
  id: z.string(),
  url: z.url(),
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: z.xor([ChallengeUserSchema, z.null()]),
  variant: VariantSchema,
  rated: z.boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: GameColorSchema.exactOptional(),
  perf: z.object({ icon: z.string(), name: z.string() }),
  direction: z.enum(['in', 'out']).exactOptional(),
  initialFen: z.string().exactOptional(),
  rematchOf: z.string().exactOptional(),
})

export type ChallengeJsonSchema = z.infer<typeof ChallengeJsonSchema>

export const ChallengeEventSchema = z.object({
  type: z.literal('challenge'),
  challenge: ChallengeJsonSchema,
  compat: GameCompatSchema.exactOptional(),
})

export type ChallengeEventSchema = z.infer<typeof ChallengeEventSchema>

export const ChallengeCanceledEventSchema = z.object({
  type: z.literal('challengeCanceled'),
  challenge: ChallengeJsonSchema,
})

export type ChallengeCanceledEventSchema = z.infer<typeof ChallengeCanceledEventSchema>

export const ChallengeDeclinedJsonSchema = z.intersection(
  ChallengeJsonSchema,
  z.object({
    declineReason: z
      .string()
      .meta({
        description: 'Human readable, possibly translated reason why the challenge was declined.',
      }),
    declineReasonKey: z
      .enum([
        'generic',
        'later',
        'toofast',
        'tooslow',
        'timecontrol',
        'rated',
        'casual',
        'standard',
        'variant',
        'nobot',
        'onlybot',
      ])
      .meta({
        description: 'Untranslated, computer-matchable reason why the challenge was declined.',
      }),
  }),
)

export type ChallengeDeclinedJsonSchema = z.infer<typeof ChallengeDeclinedJsonSchema>

export const ChallengeDeclinedEventSchema = z.object({
  type: z.literal('challengeDeclined'),
  challenge: ChallengeDeclinedJsonSchema,
})

export type ChallengeDeclinedEventSchema = z.infer<typeof ChallengeDeclinedEventSchema>

export const GameEventPlayerSchema = z.object({
  aiLevel: z.int().exactOptional(),
  id: z.string(),
  name: z.string(),
  title: z.xor([TitleSchema, z.null()]).exactOptional(),
  rating: z.int().exactOptional(),
  ratingDiff: z.int().exactOptional(),
  provisional: z.boolean().exactOptional(),
})

export type GameEventPlayerSchema = z.infer<typeof GameEventPlayerSchema>

export const GameStateEventSchema = z.object({
  type: z.literal('gameState'),
  moves: z
    .string()
    .meta({
      description:
        'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
    }),
  wtime: z.int().meta({ description: 'Integer of milliseconds White has left on the clock' }),
  btime: z.int().meta({ description: 'Integer of milliseconds Black has left on the clock' }),
  winc: z.int().meta({ description: 'Integer of White Fisher increment.' }),
  binc: z.int().meta({ description: 'Integer of Black Fisher increment.' }),
  status: GameStatusNameSchema,
  winner: GameColorSchema.meta({ description: 'Color of the winner, if any' }).exactOptional(),
  wdraw: z
    .boolean()
    .meta({ description: 'true if white is offering draw, else omitted' })
    .exactOptional(),
  bdraw: z
    .boolean()
    .meta({ description: 'true if black is offering draw, else omitted' })
    .exactOptional(),
  wtakeback: z
    .boolean()
    .meta({ description: 'true if white is proposing takeback, else omitted' })
    .exactOptional(),
  btakeback: z
    .boolean()
    .meta({ description: 'true if black is proposing takeback, else omitted' })
    .exactOptional(),
  expiration: z
    .object({
      idleMillis: z
        .int()
        .meta({
          description: 'Milliseconds since the last move was played, or since the game started',
        }),
      millisToMove: z
        .int()
        .meta({
          description: 'Time each player has to make their first move, before the game is aborted',
        }),
    })
    .meta({
      description: "A game may be aborted if a player doesn't make their first move in time",
    })
    .exactOptional(),
})

export type GameStateEventSchema = z.infer<typeof GameStateEventSchema>

export const GameFullEventSchema = z.object({
  type: z.literal('gameFull'),
  id: z.string(),
  variant: VariantSchema,
  clock: z
    .object({
      initial: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Initial time in milliseconds' })
        .exactOptional(),
      increment: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Increment time in milliseconds' })
        .exactOptional(),
    })
    .exactOptional(),
  speed: SpeedSchema,
  perf: z.object({
    name: z
      .string()
      .meta({ description: 'Translated perf name (e.g. "Classical" or "Blitz")' })
      .exactOptional(),
  }),
  rated: z.boolean(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: z.string().default('startpos'),
  state: GameStateEventSchema,
  daysPerTurn: z.int().meta({ description: 'If the game is correspondence' }).exactOptional(),
  tournamentId: z.string().exactOptional(),
})

export type GameFullEventSchema = z.infer<typeof GameFullEventSchema>

export const ChatLineEventSchema = z.object({
  type: z.literal('chatLine'),
  room: z.enum(['player', 'spectator']),
  username: z.string(),
  text: z.string(),
})

export type ChatLineEventSchema = z.infer<typeof ChatLineEventSchema>

export const OpponentGoneEventSchema = z.object({
  type: z.literal('opponentGone'),
  gone: z.boolean(),
  claimWinInSeconds: z.int().exactOptional(),
})

export type OpponentGoneEventSchema = z.infer<typeof OpponentGoneEventSchema>

export const PlayerGameChatSchema = z.array(z.object({ text: z.string(), user: z.string() }))

export type PlayerGameChatSchema = z.infer<typeof PlayerGameChatSchema>

export const ChallengeOpenJsonSchema = z.object({
  id: z.string(),
  url: z.url(),
  status: ChallengeStatusSchema,
  challenger: z.null(),
  destUser: z.null(),
  variant: VariantSchema,
  rated: z.boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: GameColorSchema.exactOptional(),
  perf: z.object({ icon: z.string().exactOptional(), name: z.string().exactOptional() }),
  initialFen: z.string().exactOptional(),
  urlWhite: z.url(),
  urlBlack: z.url(),
  open: z.object({
    userIds: z
      .array(z.string())
      .length(2)
      .meta({
        description:
          'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
      })
      .exactOptional(),
  }),
})

export type ChallengeOpenJsonSchema = z.infer<typeof ChallengeOpenJsonSchema>

export const BulkPairingSchema = z.object({
  id: z.string(),
  games: z.array(
    z.object({
      id: z.string().exactOptional(),
      black: z.string().exactOptional(),
      white: z.string().exactOptional(),
    }),
  ),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: z.int(),
  pairedAt: z.int().nullable(),
  rated: z.boolean(),
  startClocksAt: z.int().nullable(),
  scheduledAt: z.int(),
})

export type BulkPairingSchema = z.infer<typeof BulkPairingSchema>

export const CloudEvalSchema = z.object({
  depth: z.int(),
  fen: z.string(),
  knodes: z.int(),
  pvs: z.array(
    z.xor([
      z.object({
        cp: z.int().meta({ description: "Evaluation in centi-pawns, from White's point of view" }),
        moves: z
          .string()
          .meta({
            description:
              'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          }),
      }),
      z.object({
        mate: z
          .int()
          .meta({ description: "Evaluation in moves to mate, from White's point of view" }),
        moves: z
          .string()
          .meta({
            description:
              'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          }),
      }),
    ]),
  ),
})

export type CloudEvalSchema = z.infer<typeof CloudEvalSchema>

export const UciVariantSchema = z
  .enum([
    'chess',
    'crazyhouse',
    'antichess',
    'atomic',
    'horde',
    'kingofthehill',
    'racingkings',
    '3check',
  ])
  .default('chess')

export type UciVariantSchema = z.infer<typeof UciVariantSchema>

export const ExternalEngineSchema = z.object({
  id: z.string().meta({ description: 'Unique engine registration ID.' }),
  name: z.string().min(3).max(200).meta({ description: 'Display name of the engine.' }),
  clientSecret: z
    .string()
    .meta({
      description:
        'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
    }),
  userId: z.string().meta({ description: 'The user this engine has been registered for.' }),
  maxThreads: z
    .int()
    .min(1)
    .max(65536)
    .meta({ description: 'Maximum number of available threads.' }),
  maxHash: z
    .int()
    .min(1)
    .max(1048576)
    .meta({ description: 'Maximum available hash table size, in MiB.' }),
  variants: z.array(UciVariantSchema).meta({ description: 'List of supported chess variants.' }),
  providerData: z
    .string()
    .nullable()
    .meta({
      description:
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
    })
    .exactOptional(),
})

export type ExternalEngineSchema = z.infer<typeof ExternalEngineSchema>

export const ExternalEngineRegistrationSchema = z.object({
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
})

export type ExternalEngineRegistrationSchema = z.infer<typeof ExternalEngineRegistrationSchema>

export const ExternalEngineWorkCommonSchema = z.object({
  sessionId: z
    .string()
    .meta({
      description:
        'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
    }),
  threads: z.int().min(1).meta({ description: 'Number of threads to use for analysis.' }),
  hash: z.int().min(1).meta({ description: 'Hash table size to use for analysis, in MiB.' }),
  multiPv: z.int().min(1).max(5).meta({ description: 'Requested number of principal variations.' }),
  variant: UciVariantSchema,
  initialFen: z.string().meta({ description: 'Initial position of the game.' }),
  moves: z
    .array(z.string())
    .meta({ description: 'List of moves played from the initial position, in UCI notation.' }),
})

export type ExternalEngineWorkCommonSchema = z.infer<typeof ExternalEngineWorkCommonSchema>

export const ExternalEngineWorkSchema = z.xor([
  z.intersection(
    z.object({
      movetime: z
        .int()
        .min(1)
        .meta({ description: 'Amount of time to analyse the position, in milliseconds.' }),
    }),
    ExternalEngineWorkCommonSchema,
  ),
  z.intersection(
    z.object({ depth: z.int().min(1).meta({ description: 'Analysis target depth' }) }),
    ExternalEngineWorkCommonSchema,
  ),
  z.intersection(
    z.object({
      nodes: z.int().min(1).meta({ description: 'Number of nodes to analyse in the position' }),
    }),
    ExternalEngineWorkCommonSchema,
  ),
])

export type ExternalEngineWorkSchema = z.infer<typeof ExternalEngineWorkSchema>

export const OAuthErrorSchema = z.object({
  error: z.string().meta({ description: 'The cause of the error.' }),
  error_description: z
    .string()
    .meta({ description: 'The reason why the request was rejected.' })
    .exactOptional(),
})

export type OAuthErrorSchema = z.infer<typeof OAuthErrorSchema>

export const OpeningExplorerOpeningSchema = z.object({ eco: z.string(), name: z.string() })

export type OpeningExplorerOpeningSchema = z.infer<typeof OpeningExplorerOpeningSchema>

export const OpeningExplorerGamePlayerSchema = z.object({
  name: z.string(),
  title: z.string().meta({ description: 'Title of the player, if any' }).exactOptional(),
  rating: z.int(),
})

export type OpeningExplorerGamePlayerSchema = z.infer<typeof OpeningExplorerGamePlayerSchema>

export const OpeningExplorerMastersGameSchema = z.object({
  id: z.string(),
  winner: z.xor([GameColorSchema, z.null()]),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: z.int(),
  month: z.string().nullable().meta({ description: 'Month of the game, if known' }),
})

export type OpeningExplorerMastersGameSchema = z.infer<typeof OpeningExplorerMastersGameSchema>

export const OpeningExplorerMastersSchema = z.object({
  opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
  white: z.int(),
  draws: z.int(),
  black: z.int(),
  moves: z.array(
    z.object({
      uci: z.string(),
      san: z.string(),
      averageRating: z.int(),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
      game: z.xor([OpeningExplorerMastersGameSchema, z.null()]),
      opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
    }),
  ),
  topGames: z.array(
    z.intersection(z.object({ uci: z.string() }), OpeningExplorerMastersGameSchema),
  ),
})

export type OpeningExplorerMastersSchema = z.infer<typeof OpeningExplorerMastersSchema>

export const OpeningExplorerLichessGameSchema = z.object({
  id: z.string(),
  winner: z.xor([GameColorSchema, z.null()]),
  speed: SpeedSchema.exactOptional(),
  mode: z.enum(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: z.int(),
  month: z.string(),
})

export type OpeningExplorerLichessGameSchema = z.infer<typeof OpeningExplorerLichessGameSchema>

export const OpeningExplorerLichessSchema = z.object({
  opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
  white: z.int(),
  draws: z.int(),
  black: z.int(),
  moves: z.array(
    z.object({
      uci: z.string(),
      san: z.string(),
      averageRating: z.int(),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
      game: z.xor([OpeningExplorerLichessGameSchema, z.null()]),
      opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
    }),
  ),
  topGames: z.array(
    z.intersection(z.object({ uci: z.string() }), OpeningExplorerLichessGameSchema),
  ),
  recentGames: z.array(
    z.intersection(z.object({ uci: z.string() }), OpeningExplorerLichessGameSchema),
  ),
  history: z
    .array(z.object({ month: z.string(), white: z.int(), draws: z.int(), black: z.int() }))
    .meta({ description: 'Only with `history=true`' })
    .exactOptional(),
})

export type OpeningExplorerLichessSchema = z.infer<typeof OpeningExplorerLichessSchema>

export const OpeningExplorerPlayerGameSchema = z.object({
  id: z.string(),
  winner: z.xor([GameColorSchema, z.null()]),
  speed: SpeedSchema,
  mode: z.enum(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: z.int(),
  month: z.string(),
})

export type OpeningExplorerPlayerGameSchema = z.infer<typeof OpeningExplorerPlayerGameSchema>

export const OpeningExplorerPlayerSchema = z.object({
  opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
  queuePosition: z.int().meta({ description: 'Waiting for other players to be indexed first' }),
  white: z.int(),
  draws: z.int(),
  black: z.int(),
  moves: z.array(
    z.object({
      uci: z.string(),
      san: z.string(),
      averageOpponentRating: z.int(),
      performance: z.int(),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
      game: z.xor([OpeningExplorerPlayerGameSchema, z.null()]),
      opening: z.xor([OpeningExplorerOpeningSchema, z.null()]),
    }),
  ),
  recentGames: z.array(
    z.intersection(z.object({ uci: z.string() }), OpeningExplorerPlayerGameSchema),
  ),
})

export type OpeningExplorerPlayerSchema = z.infer<typeof OpeningExplorerPlayerSchema>

export const TablebaseMoveSchema = z.object({
  uci: z.string(),
  san: z.string(),
  category: z.enum([
    'loss',
    'unknown',
    'syzygy-loss',
    'maybe-loss',
    'blessed-loss',
    'draw',
    'cursed-win',
    'maybe-win',
    'syzygy-win',
    'win',
  ]),
  dtz: z.int().nullable().exactOptional(),
  precise_dtz: z.int().nullable().exactOptional(),
  dtc: z.int().nullable().exactOptional(),
  dtm: z.int().nullable().exactOptional(),
  dtw: z.int().nullable().exactOptional(),
  zeroing: z.boolean().exactOptional(),
  conversion: z.boolean().exactOptional(),
  checkmate: z.boolean().exactOptional(),
  stalemate: z.boolean().exactOptional(),
  variant_win: z.boolean().exactOptional(),
  variant_loss: z.boolean().exactOptional(),
  insufficient_material: z.boolean().exactOptional(),
})

export type TablebaseMoveSchema = z.infer<typeof TablebaseMoveSchema>

export const TablebaseJsonSchema = z.object({
  category: z
    .enum([
      'win',
      'unknown',
      'syzygy-win',
      'maybe-win',
      'cursed-win',
      'draw',
      'blessed-loss',
      'maybe-loss',
      'syzygy-loss',
      'loss',
    ])
    .meta({
      description:
        '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
    }),
  dtz: z
    .int()
    .nullable()
    .meta({
      description:
        "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
    })
    .exactOptional(),
  precise_dtz: z
    .int()
    .nullable()
    .meta({
      description: "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
    })
    .exactOptional(),
  dtc: z
    .int()
    .nullable()
    .meta({
      description:
        'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
    })
    .exactOptional(),
  dtm: z
    .int()
    .nullable()
    .meta({
      description:
        'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
    })
    .exactOptional(),
  dtw: z
    .int()
    .nullable()
    .meta({
      description:
        'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
    })
    .exactOptional(),
  checkmate: z.boolean().exactOptional(),
  stalemate: z.boolean().exactOptional(),
  variant_win: z.boolean().meta({ description: 'Only in chess variants' }).exactOptional(),
  variant_loss: z.boolean().meta({ description: 'Only in chess variants' }).exactOptional(),
  insufficient_material: z.boolean().exactOptional(),
  moves: z
    .array(TablebaseMoveSchema)
    .meta({ description: 'Information about legal moves, best first' }),
})

export type TablebaseJsonSchema = z.infer<typeof TablebaseJsonSchema>
