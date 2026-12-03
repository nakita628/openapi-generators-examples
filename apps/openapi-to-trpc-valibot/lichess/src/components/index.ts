import * as v from 'valibot'

export const FlairSchema = v.pipe(
  v.string(),
  v.description(
    'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
  ),
)

export type FlairSchema = v.InferOutput<typeof FlairSchema>

export const TitleSchema = v.pipe(
  v.picklist(['GM', 'WGM', 'IM', 'WIM', 'FM', 'WFM', 'NM', 'CM', 'WCM', 'WNM', 'LM', 'BOT']),
  v.description('only appears if the user is a titled player or a bot user'),
)

export type TitleSchema = v.InferOutput<typeof TitleSchema>

export const PatronSchema = v.pipe(
  v.boolean(),
  v.description('Use patronColor value instead to determine if player is a patron.\n'),
  v.metadata({ deprecated: true }),
)

export type PatronSchema = v.InferOutput<typeof PatronSchema>

export const PatronColorSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.description(
    'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
  ),
)

export type PatronColorSchema = v.InferOutput<typeof PatronColorSchema>

export const TopUserSchema = v.object({
  id: v.string(),
  username: v.string(),
  perfs: v.optional(
    v.record(
      v.string(),
      v.object({
        rating: v.pipe(v.number(), v.integer()),
        progress: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  title: v.optional(TitleSchema),
  patron: v.optional(PatronSchema),
  patronColor: v.optional(PatronColorSchema),
  online: v.optional(v.boolean()),
})

export type TopUserSchema = v.InferOutput<typeof TopUserSchema>

export const PerfTop10Schema = v.pipe(v.array(TopUserSchema), v.length(10))

export type PerfTop10Schema = v.InferOutput<typeof PerfTop10Schema>

export const Top10sSchema = v.object({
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

export type Top10sSchema = v.InferOutput<typeof Top10sSchema>

export const LeaderboardSchema = v.object({ users: v.array(TopUserSchema) })

export type LeaderboardSchema = v.InferOutput<typeof LeaderboardSchema>

export const PerfSchema = v.object({
  games: v.pipe(v.number(), v.integer()),
  rating: v.pipe(v.number(), v.integer()),
  rd: v.pipe(v.pipe(v.number(), v.integer()), v.description('rating deviation')),
  prog: v.pipe(v.number(), v.integer()),
  prov: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
      ),
    ),
  ),
  rank: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('global lichess ranking, only appears for recently active players'),
    ),
  ),
})

export type PerfSchema = v.InferOutput<typeof PerfSchema>

export const PuzzleModePerfSchema = v.object({
  runs: v.pipe(v.number(), v.integer()),
  score: v.pipe(v.number(), v.integer()),
})

export type PuzzleModePerfSchema = v.InferOutput<typeof PuzzleModePerfSchema>

export const PerfsSchema = v.partial(
  v.object({
    chess960: PerfSchema,
    atomic: PerfSchema,
    racingKings: PerfSchema,
    ultraBullet: PerfSchema,
    blitz: PerfSchema,
    kingOfTheHill: PerfSchema,
    threeCheck: PerfSchema,
    antichess: PerfSchema,
    crazyhouse: PerfSchema,
    bullet: PerfSchema,
    correspondence: PerfSchema,
    horde: PerfSchema,
    puzzle: PerfSchema,
    classical: PerfSchema,
    rapid: PerfSchema,
    storm: PuzzleModePerfSchema,
    racer: PuzzleModePerfSchema,
    streak: PuzzleModePerfSchema,
  }),
)

export type PerfsSchema = v.InferOutput<typeof PerfsSchema>

export const ProfileSchema = v.partial(
  v.object({
    flag: v.string(),
    location: v.string(),
    bio: v.string(),
    realName: v.string(),
    fideRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    uscfRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    ecfRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    cfcRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    rcfRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    dsbRating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only appears if a user has set them'),
    ),
    links: v.string(),
  }),
)

export type ProfileSchema = v.InferOutput<typeof ProfileSchema>

export const PlayTimeSchema = v.object({
  total: v.pipe(v.number(), v.integer()),
  tv: v.pipe(v.number(), v.integer()),
  human: v.optional(v.pipe(v.number(), v.integer())),
})

export type PlayTimeSchema = v.InferOutput<typeof PlayTimeSchema>

export const UserSchema = v.object({
  id: v.string(),
  username: v.string(),
  perfs: v.optional(PerfsSchema),
  title: v.optional(TitleSchema),
  flair: v.optional(FlairSchema),
  createdAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  disabled: v.optional(
    v.pipe(v.boolean(), v.description("only appears if a user's account is closed")),
  ),
  tosViolation: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
      ),
    ),
  ),
  profile: v.optional(ProfileSchema),
  seenAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  playTime: v.optional(PlayTimeSchema),
  patron: v.optional(PatronSchema),
  patronColor: v.optional(PatronColorSchema),
  verified: v.optional(v.boolean()),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const CountSchema = v.object({
  all: v.pipe(v.number(), v.integer()),
  rated: v.pipe(v.number(), v.integer()),
  ai: v.optional(v.pipe(v.number(), v.integer())),
  draw: v.pipe(v.number(), v.integer()),
  drawH: v.optional(v.pipe(v.number(), v.integer())),
  loss: v.pipe(v.number(), v.integer()),
  lossH: v.optional(v.pipe(v.number(), v.integer())),
  win: v.pipe(v.number(), v.integer()),
  winH: v.optional(v.pipe(v.number(), v.integer())),
  bookmark: v.pipe(v.number(), v.integer()),
  playing: v.pipe(v.number(), v.integer()),
  import: v.pipe(v.number(), v.integer()),
  me: v.pipe(v.number(), v.integer()),
})

export type CountSchema = v.InferOutput<typeof CountSchema>

export const UserStreamerSchema = v.partial(
  v.object({
    twitch: v.partial(v.object({ channel: v.pipe(v.string(), v.url()) })),
    youtube: v.partial(v.object({ channel: v.pipe(v.string(), v.url()) })),
  }),
)

export type UserStreamerSchema = v.InferOutput<typeof UserStreamerSchema>

export const UserExtendedSchema = v.intersect([
  UserSchema,
  v.object({
    url: v.pipe(v.string(), v.url()),
    playing: v.optional(v.pipe(v.string(), v.url())),
    count: v.optional(CountSchema),
    streaming: v.optional(v.boolean()),
    streamer: v.optional(UserStreamerSchema),
    followable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
        ),
      ),
    ),
    following: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
        ),
      ),
    ),
    blocking: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
        ),
      ),
    ),
    fideId: v.optional(v.number()),
  }),
])

export type UserExtendedSchema = v.InferOutput<typeof UserExtendedSchema>

export const PerfTypeSchema = v.picklist([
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

export type PerfTypeSchema = v.InferOutput<typeof PerfTypeSchema>

export const RatingHistoryEntrySchema = v.partial(
  v.object({
    name: v.union([v.literal('puzzle'), PerfTypeSchema]),
    points: v.array(
      v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(4)),
        v.description('[year, month, day, rating]'),
      ),
    ),
  }),
)

export type RatingHistoryEntrySchema = v.InferOutput<typeof RatingHistoryEntrySchema>

export const RatingHistorySchema = v.array(RatingHistoryEntrySchema)

export type RatingHistorySchema = v.InferOutput<typeof RatingHistorySchema>

export const LightUserSchema = v.object({
  id: v.string(),
  name: v.string(),
  flair: v.optional(FlairSchema),
  title: v.optional(TitleSchema),
  patron: v.optional(PatronSchema),
  patronColor: v.optional(PatronColorSchema),
})

export type LightUserSchema = v.InferOutput<typeof LightUserSchema>

export const PerfStatSchema = v.object({
  user: v.object({ name: v.string() }),
  perf: v.partial(
    v.object({
      glicko: v.partial(
        v.object({ rating: v.number(), deviation: v.number(), provisional: v.boolean() }),
      ),
      nb: v.pipe(v.number(), v.integer()),
      progress: v.pipe(v.number(), v.integer()),
    }),
  ),
  rank: v.nullable(v.pipe(v.number(), v.integer())),
  percentile: v.number(),
  stat: v.object({
    highest: v.optional(
      v.object({
        int: v.pipe(v.number(), v.integer()),
        at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: v.string(),
      }),
    ),
    lowest: v.optional(
      v.object({
        int: v.pipe(v.number(), v.integer()),
        at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: v.string(),
      }),
    ),
    bestWins: v.object({
      results: v.array(
        v.object({
          opRating: v.pipe(v.number(), v.integer()),
          opId: LightUserSchema,
          at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: v.string(),
        }),
      ),
    }),
    worstLosses: v.object({
      results: v.array(
        v.object({
          opRating: v.pipe(v.number(), v.integer()),
          opId: LightUserSchema,
          at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: v.string(),
        }),
      ),
    }),
    count: v.object({
      all: v.pipe(v.number(), v.integer()),
      rated: v.pipe(v.number(), v.integer()),
      win: v.pipe(v.number(), v.integer()),
      loss: v.pipe(v.number(), v.integer()),
      draw: v.pipe(v.number(), v.integer()),
      tour: v.pipe(v.number(), v.integer()),
      berserk: v.pipe(v.number(), v.integer()),
      opAvg: v.number(),
      seconds: v.pipe(v.number(), v.integer()),
      disconnects: v.pipe(v.number(), v.integer()),
    }),
    resultStreak: v.object({
      win: v.object({
        cur: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
        max: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
      }),
      loss: v.object({
        cur: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
        max: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(v.object({ at: v.string(), gameId: v.string() })),
          to: v.optional(v.object({ at: v.string(), gameId: v.string() })),
        }),
      }),
    }),
    playStreak: v.object({
      nb: v.object({
        cur: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
        max: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
      }),
      time: v.object({
        cur: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
        max: v.object({
          v: v.pipe(v.number(), v.integer()),
          from: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
          to: v.optional(
            v.object({
              at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: v.string(),
            }),
          ),
        }),
      }),
      lastDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  }),
})

export type PerfStatSchema = v.InferOutput<typeof PerfStatSchema>

export const UserActivityScoreSchema = v.object({
  win: v.pipe(v.number(), v.integer()),
  loss: v.pipe(v.number(), v.integer()),
  draw: v.pipe(v.number(), v.integer()),
  rp: v.object({ before: v.pipe(v.number(), v.integer()), after: v.pipe(v.number(), v.integer()) }),
})

export type UserActivityScoreSchema = v.InferOutput<typeof UserActivityScoreSchema>

export const GameColorSchema = v.picklist(['white', 'black'])

export type GameColorSchema = v.InferOutput<typeof GameColorSchema>

export const VariantKeySchema = v.optional(
  v.picklist([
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
  ]),
  'standard',
)

export type VariantKeySchema = v.InferOutput<typeof VariantKeySchema>

export const UserActivityCorrespondenceGameSchema = v.object({
  id: v.string(),
  color: GameColorSchema,
  url: v.pipe(v.string(), v.url()),
  variant: v.optional(VariantKeySchema),
  speed: v.optional(v.literal('correspondence')),
  perf: v.optional(v.literal('correspondence')),
  rated: v.optional(v.boolean()),
  opponent: v.union([
    v.object({ aiLevel: v.pipe(v.number(), v.integer()) }),
    v.object({ user: v.string(), rating: v.pipe(v.number(), v.integer()) }),
  ]),
})

export type UserActivityCorrespondenceGameSchema = v.InferOutput<
  typeof UserActivityCorrespondenceGameSchema
>

export const UserActivityFollowListSchema = v.object({
  ids: v.array(v.string()),
  nb: v.optional(v.pipe(v.number(), v.integer())),
})

export type UserActivityFollowListSchema = v.InferOutput<typeof UserActivityFollowListSchema>

export const UserActivitySchema = v.object({
  interval: v.object({
    start: v.pipe(v.number(), v.integer()),
    end: v.pipe(v.number(), v.integer()),
  }),
  games: v.optional(
    v.partial(
      v.object({
        chess960: UserActivityScoreSchema,
        atomic: UserActivityScoreSchema,
        racingKings: UserActivityScoreSchema,
        ultraBullet: UserActivityScoreSchema,
        blitz: UserActivityScoreSchema,
        kingOfTheHill: UserActivityScoreSchema,
        bullet: UserActivityScoreSchema,
        correspondence: UserActivityScoreSchema,
        horde: UserActivityScoreSchema,
        puzzle: UserActivityScoreSchema,
        classical: UserActivityScoreSchema,
        rapid: UserActivityScoreSchema,
      }),
    ),
  ),
  puzzles: v.optional(v.partial(v.object({ score: UserActivityScoreSchema }))),
  storm: v.optional(PuzzleModePerfSchema),
  racer: v.optional(PuzzleModePerfSchema),
  streak: v.optional(PuzzleModePerfSchema),
  tournaments: v.optional(
    v.partial(
      v.object({
        nb: v.pipe(v.number(), v.integer()),
        best: v.array(
          v.object({
            tournament: v.object({ id: v.string(), name: v.string() }),
            nbGames: v.pipe(v.number(), v.integer()),
            score: v.pipe(v.number(), v.integer()),
            rank: v.pipe(v.number(), v.integer()),
            rankPercent: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
  ),
  practice: v.optional(
    v.array(
      v.object({ url: v.string(), name: v.string(), nbPositions: v.pipe(v.number(), v.integer()) }),
    ),
  ),
  simuls: v.optional(v.array(v.string())),
  correspondenceMoves: v.optional(
    v.object({
      nb: v.pipe(v.number(), v.integer()),
      games: v.array(UserActivityCorrespondenceGameSchema),
    }),
  ),
  correspondenceEnds: v.optional(
    v.object({
      correspondence: v.object({
        score: UserActivityScoreSchema,
        games: v.array(UserActivityCorrespondenceGameSchema),
      }),
    }),
  ),
  follows: v.optional(
    v.partial(v.object({ in: UserActivityFollowListSchema, out: UserActivityFollowListSchema })),
  ),
  studies: v.optional(v.array(v.object({ id: v.string(), name: v.string() }))),
  teams: v.optional(
    v.array(
      v.object({
        url: v.pipe(v.string(), v.url()),
        name: v.string(),
        flair: v.optional(FlairSchema),
      }),
    ),
  ),
  posts: v.optional(
    v.array(
      v.object({
        topicUrl: v.string(),
        topicName: v.string(),
        posts: v.array(v.object({ url: v.string(), text: v.string() })),
      }),
    ),
  ),
  patron: v.optional(v.object({ months: v.pipe(v.number(), v.integer()) })),
  stream: v.optional(v.boolean()),
})

export type UserActivitySchema = v.InferOutput<typeof UserActivitySchema>

export const PuzzleAndGameSchema = v.object({
  game: v.strictObject({
    clock: v.string(),
    id: v.string(),
    perf: v.object({ key: PerfTypeSchema, name: v.string() }),
    pgn: v.string(),
    players: v.pipe(
      v.array(
        v.object({
          color: GameColorSchema,
          flair: v.optional(FlairSchema),
          id: v.string(),
          name: v.string(),
          patron: v.optional(PatronSchema),
          patronColor: v.optional(PatronColorSchema),
          rating: v.pipe(v.number(), v.integer()),
          title: v.optional(TitleSchema),
        }),
      ),
      v.length(2),
    ),
    rated: v.boolean(),
  }),
  puzzle: v.strictObject({
    id: v.string(),
    initialPly: v.pipe(v.number(), v.integer()),
    plays: v.pipe(v.number(), v.integer()),
    rating: v.pipe(v.number(), v.integer()),
    fen: v.optional(v.string()),
    lastMove: v.optional(v.pipe(v.string(), v.description('In UCI format, e.g. "e2e4"'))),
    solution: v.array(v.string()),
    themes: v.array(v.string()),
  }),
})

export type PuzzleAndGameSchema = v.InferOutput<typeof PuzzleAndGameSchema>

export const PuzzleGlickoSchema = v.partial(
  v.object({ rating: v.number(), deviation: v.number(), provisional: v.boolean() }),
)

export type PuzzleGlickoSchema = v.InferOutput<typeof PuzzleGlickoSchema>

export const PuzzleBatchSelectSchema = v.partial(
  v.object({ puzzles: v.array(PuzzleAndGameSchema), glicko: PuzzleGlickoSchema }),
)

export type PuzzleBatchSelectSchema = v.InferOutput<typeof PuzzleBatchSelectSchema>

export const PuzzleBatchSolveRequestSchema = v.partial(
  v.object({
    solutions: v.array(
      v.partial(v.object({ id: v.string(), win: v.boolean(), rated: v.boolean() })),
    ),
  }),
)

export type PuzzleBatchSolveRequestSchema = v.InferOutput<typeof PuzzleBatchSolveRequestSchema>

export const PuzzleBatchSolveResponseSchema = v.partial(
  v.object({
    puzzles: v.array(PuzzleAndGameSchema),
    glicko: PuzzleGlickoSchema,
    rounds: v.array(
      v.partial(
        v.object({ id: v.string(), win: v.boolean(), ratingDiff: v.pipe(v.number(), v.integer()) }),
      ),
    ),
  }),
)

export type PuzzleBatchSolveResponseSchema = v.InferOutput<typeof PuzzleBatchSolveResponseSchema>

export const PuzzleActivitySchema = v.object({
  date: v.pipe(v.number(), v.integer()),
  puzzle: v.object({
    fen: v.string(),
    id: v.string(),
    lastMove: v.string(),
    plays: v.pipe(v.number(), v.integer()),
    rating: v.pipe(v.number(), v.integer()),
    solution: v.array(v.string()),
    themes: v.array(v.string()),
  }),
  win: v.boolean(),
})

export type PuzzleActivitySchema = v.InferOutput<typeof PuzzleActivitySchema>

export const PuzzleReplaySchema = v.object({
  replay: v.object({
    days: v.pipe(v.number(), v.integer()),
    theme: v.string(),
    nb: v.pipe(v.number(), v.integer()),
    remaining: v.array(v.string()),
  }),
  angle: v.object({ key: v.string(), name: v.string(), desc: v.string() }),
})

export type PuzzleReplaySchema = v.InferOutput<typeof PuzzleReplaySchema>

export const PuzzlePerformanceSchema = v.object({
  firstWins: v.pipe(v.number(), v.integer()),
  nb: v.pipe(v.number(), v.integer()),
  performance: v.pipe(v.number(), v.integer()),
  puzzleRatingAvg: v.pipe(v.number(), v.integer()),
  replayWins: v.pipe(v.number(), v.integer()),
})

export type PuzzlePerformanceSchema = v.InferOutput<typeof PuzzlePerformanceSchema>

export const PuzzleDashboardSchema = v.object({
  days: v.pipe(v.number(), v.integer()),
  global: PuzzlePerformanceSchema,
  themes: v.record(v.string(), v.object({ results: PuzzlePerformanceSchema, theme: v.string() })),
})

export type PuzzleDashboardSchema = v.InferOutput<typeof PuzzleDashboardSchema>

export const PuzzleStormDashboardSchema = v.object({
  days: v.array(
    v.object({
      _id: v.string(),
      combo: v.pipe(v.number(), v.integer()),
      errors: v.pipe(v.number(), v.integer()),
      highest: v.pipe(v.number(), v.integer()),
      moves: v.pipe(v.number(), v.integer()),
      runs: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      time: v.pipe(v.number(), v.integer()),
    }),
  ),
  high: v.object({
    allTime: v.pipe(v.number(), v.integer()),
    day: v.pipe(v.number(), v.integer()),
    month: v.pipe(v.number(), v.integer()),
    week: v.pipe(v.number(), v.integer()),
  }),
})

export type PuzzleStormDashboardSchema = v.InferOutput<typeof PuzzleStormDashboardSchema>

export const PuzzleRacerSchema = v.object({ id: v.string(), url: v.pipe(v.string(), v.url()) })

export type PuzzleRacerSchema = v.InferOutput<typeof PuzzleRacerSchema>

export const PuzzleRaceResultsSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier of the puzzle race')),
  owner: v.pipe(v.string(), v.description('Owner of the puzzle race')),
  players: v.pipe(
    v.array(
      v.object({
        name: v.pipe(v.string(), v.description('Player username')),
        score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Player's current score in the race"),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('User ID. Missing if player is anonymous.')),
        ),
        flair: v.optional(v.pipe(v.string(), v.description("User's flair icon"))),
        patron: v.optional(PatronSchema),
        patronColor: v.optional(PatronColorSchema),
      }),
    ),
    v.description('List of players participating in the race'),
  ),
  puzzles: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Puzzle ID')),
        fen: v.pipe(v.string(), v.description('X-FEN position of the puzzle')),
        line: v.pipe(v.string(), v.description('Solution moves sequence')),
        rating: v.pipe(v.pipe(v.number(), v.integer()), v.description('Puzzle Glicko2 rating')),
      }),
    ),
    v.description('List of puzzles in the race'),
  ),
  finishesAt: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Timestamp in milliseconds when the race finishes'),
  ),
  startsAt: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Timestamp in milliseconds when the race started'),
  ),
})

export type PuzzleRaceResultsSchema = v.InferOutput<typeof PuzzleRaceResultsSchema>

export const NotFoundSchema = v.object({ error: v.string() })

export type NotFoundSchema = v.InferOutput<typeof NotFoundSchema>

export const UserPreferencesSchema = v.partial(
  v.object({
    bgImg: v.pipe(v.string(), v.url()),
    is3d: v.boolean(),
    theme: v.picklist([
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
    ]),
    pieceSet: v.picklist([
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
    ]),
    theme3d: v.picklist([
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
    ]),
    pieceSet3d: v.picklist([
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
    ]),
    soundSet: v.picklist([
      'silent',
      'standard',
      'piano',
      'nes',
      'sfx',
      'futuristic',
      'robot',
      'music',
      'speech',
    ]),
    blindfold: v.pipe(v.number(), v.integer()),
    autoQueen: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 = Never, 2 = When premoving, 3 = Always'),
    ),
    autoThreefold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = Never, 2 = When time remaining < 30 seconds,  3 = Always'),
    ),
    takeback: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 = Never, 2 = In casual games only, 3 = Always'),
    ),
    moretime: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 = Never, 2 = In casual games only, 3 = Always'),
    ),
    clockTenths: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always'),
    ),
    clockBar: v.boolean(),
    clockSound: v.boolean(),
    premove: v.boolean(),
    animation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = None, 1 = Fast, 2 = Normal, 3 = Slow'),
    ),
    pieceNotation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = Chess piece symbol, 1 = KQRBN Letter'),
    ),
    captured: v.boolean(),
    follow: v.boolean(),
    highlight: v.boolean(),
    destination: v.boolean(),
    coords: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares'),
    ),
    replay: v.pipe(v.number(), v.integer()),
    challenge: v.pipe(v.number(), v.integer()),
    message: v.pipe(v.number(), v.integer()),
    submitMove: v.pipe(v.number(), v.integer()),
    confirmResign: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 = Confirm resignation and draw offers, 0 = Do not confirm'),
    ),
    insightShare: v.pipe(v.number(), v.integer()),
    keyboardMove: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 = input moves with the keyboard'),
    ),
    voiceMove: v.boolean(),
    zen: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = No, 1 = yes, 2 = in-game only'),
    ),
    ratings: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game'),
    ),
    moveEvent: v.pipe(v.number(), v.integer()),
    rookCastle: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0 = Move king two squares, 1 = Move king onto rook'),
    ),
    flairs: v.pipe(v.boolean(), v.description('Show player flairs')),
    sayGG: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.description('0 = No, 1 = When losing, 2 = When losing or drawing'),
    ),
  }),
)

export type UserPreferencesSchema = v.InferOutput<typeof UserPreferencesSchema>

export const OkSchema = v.object({ ok: v.boolean() })

export type OkSchema = v.InferOutput<typeof OkSchema>

export const GamePgnSchema = v.string()

export type GamePgnSchema = v.InferOutput<typeof GamePgnSchema>

export const SpeedSchema = v.picklist([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
])

export type SpeedSchema = v.InferOutput<typeof SpeedSchema>

export const GameStatusNameSchema = v.picklist([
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

export type GameStatusNameSchema = v.InferOutput<typeof GameStatusNameSchema>

export const GamePlayerUserSchema = v.object({
  user: LightUserSchema,
  rating: v.pipe(v.number(), v.integer()),
  ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
  name: v.optional(v.string()),
  provisional: v.optional(v.boolean()),
  analysis: v.optional(
    v.object({
      inaccuracy: v.pipe(v.number(), v.integer()),
      mistake: v.pipe(v.number(), v.integer()),
      blunder: v.pipe(v.number(), v.integer()),
      acpl: v.pipe(v.number(), v.integer()),
      accuracy: v.optional(v.pipe(v.number(), v.integer())),
      phases: v.optional(
        v.partial(
          v.object({
            opening: v.pipe(v.number(), v.integer()),
            middlegame: v.pipe(v.number(), v.integer()),
            endgame: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  ),
  team: v.optional(v.string()),
  berserk: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the player berserked. Only present in Arena tournament games.'),
    ),
  ),
})

export type GamePlayerUserSchema = v.InferOutput<typeof GamePlayerUserSchema>

export const GamePlayerAiSchema = v.pipe(
  v.object({
    aiLevel: v.pipe(v.number(), v.integer()),
    analysis: v.optional(
      v.object({
        inaccuracy: v.pipe(v.number(), v.integer()),
        mistake: v.pipe(v.number(), v.integer()),
        blunder: v.pipe(v.number(), v.integer()),
        acpl: v.pipe(v.number(), v.integer()),
        accuracy: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  }),
  v.description(
    'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
  ),
)

export type GamePlayerAiSchema = v.InferOutput<typeof GamePlayerAiSchema>

export const GamePlayersSchema = v.object({
  white: v.union([GamePlayerUserSchema, GamePlayerAiSchema]),
  black: v.union([GamePlayerUserSchema, GamePlayerAiSchema]),
})

export type GamePlayersSchema = v.InferOutput<typeof GamePlayersSchema>

export const GameOpeningSchema = v.object({
  eco: v.string(),
  name: v.string(),
  ply: v.pipe(v.number(), v.integer()),
})

export type GameOpeningSchema = v.InferOutput<typeof GameOpeningSchema>

export const GameMoveAnalysisSchema = v.partial(
  v.object({
    eval: v.pipe(v.pipe(v.number(), v.integer()), v.description('Evaluation in centipawns')),
    mate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of moves until forced mate'),
    ),
    best: v.pipe(
      v.string(),
      v.description('Best move in UCI notation (only if played move was inaccurate)'),
    ),
    variation: v.pipe(
      v.string(),
      v.description('Best variation in SAN notation (only if played move was inaccurate)'),
    ),
    judgment: v.pipe(
      v.partial(
        v.object({ name: v.picklist(['Inaccuracy', 'Mistake', 'Blunder']), comment: v.string() }),
      ),
      v.description('Judgment annotation (only if played move was inaccurate)'),
    ),
  }),
)

export type GameMoveAnalysisSchema = v.InferOutput<typeof GameMoveAnalysisSchema>

export const GameJsonSchema = v.object({
  id: v.string(),
  rated: v.boolean(),
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: v.string(),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastMoveAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: GameStatusNameSchema,
  source: v.optional(v.string()),
  players: GamePlayersSchema,
  initialFen: v.optional(v.string()),
  winner: v.optional(GameColorSchema),
  opening: v.optional(GameOpeningSchema),
  moves: v.optional(v.string()),
  pgn: v.optional(v.string()),
  daysPerTurn: v.optional(v.pipe(v.number(), v.integer())),
  analysis: v.optional(v.array(GameMoveAnalysisSchema)),
  arenaTour: v.optional(
    v.pipe(
      v.partial(v.object({ id: v.string(), name: v.string() })),
      v.description('The arena tournament the game is from'),
    ),
  ),
  swissTour: v.optional(
    v.pipe(
      v.partial(v.object({ id: v.string() })),
      v.description('The swiss tournament the game is from'),
    ),
  ),
  clock: v.optional(
    v.object({
      initial: v.pipe(v.number(), v.integer()),
      increment: v.pipe(v.number(), v.integer()),
      totalTime: v.pipe(v.number(), v.integer()),
    }),
  ),
  clocks: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  division: v.optional(
    v.partial(
      v.object({
        middle: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ply at which the middlegame begins'),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ply at which the endgame begins'),
        ),
      }),
    ),
  ),
})

export type GameJsonSchema = v.InferOutput<typeof GameJsonSchema>

export const SpectatorGameChatSchema = v.object({
  lines: v.array(v.object({ text: v.string(), user: v.string() })),
})

export type SpectatorGameChatSchema = v.InferOutput<typeof SpectatorGameChatSchema>

export const GameStatusIdSchema = v.union([
  v.literal(10),
  v.literal(20),
  v.literal(25),
  v.literal(30),
  v.literal(31),
  v.literal(32),
  v.literal(33),
  v.literal(34),
  v.literal(35),
  v.literal(36),
  v.literal(37),
  v.literal(38),
  v.literal(39),
  v.literal(60),
])

export type GameStatusIdSchema = v.InferOutput<typeof GameStatusIdSchema>

export const GameStreamGameSchema = v.object({
  id: v.string(),
  rated: v.optional(v.boolean()),
  variant: v.optional(VariantKeySchema),
  speed: v.optional(SpeedSchema),
  perf: v.optional(PerfTypeSchema),
  createdAt: v.optional(v.pipe(v.number(), v.integer())),
  status: v.optional(GameStatusIdSchema),
  statusName: v.optional(GameStatusNameSchema),
  clock: v.optional(
    v.partial(
      v.object({
        initial: v.pipe(v.number(), v.integer()),
        increment: v.pipe(v.number(), v.integer()),
        totalTime: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  players: v.optional(
    v.partial(
      v.object({
        white: v.partial(
          v.object({
            userId: v.string(),
            rating: v.pipe(v.number(), v.integer()),
            provisional: v.boolean(),
          }),
        ),
        black: v.partial(
          v.object({
            userId: v.string(),
            rating: v.pipe(v.number(), v.integer()),
            provisional: v.boolean(),
          }),
        ),
      }),
    ),
  ),
  winner: v.optional(GameColorSchema),
})

export type GameStreamGameSchema = v.InferOutput<typeof GameStreamGameSchema>

export const GameStreamSchema = v.array(GameStreamGameSchema)

export type GameStreamSchema = v.InferOutput<typeof GameStreamSchema>

export const GameSourceSchema = v.picklist([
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

export type GameSourceSchema = v.InferOutput<typeof GameSourceSchema>

export const GameStatusSchema = v.object({ id: GameStatusIdSchema, name: GameStatusNameSchema })

export type GameStatusSchema = v.InferOutput<typeof GameStatusSchema>

export const VariantSchema = v.object({
  key: VariantKeySchema,
  name: v.string(),
  short: v.optional(v.string()),
})

export type VariantSchema = v.InferOutput<typeof VariantSchema>

export const MoveStreamEntrySchema = v.union([
  v.object({
    id: v.string(),
    variant: v.optional(VariantSchema),
    speed: v.optional(SpeedSchema),
    perf: v.optional(PerfTypeSchema),
    rated: v.optional(v.boolean()),
    initialFen: v.optional(v.string()),
    fen: v.optional(v.string()),
    player: v.optional(GameColorSchema),
    turns: v.optional(v.pipe(v.number(), v.integer())),
    startedAtTurn: v.optional(v.pipe(v.number(), v.integer())),
    source: v.optional(GameSourceSchema),
    status: v.optional(GameStatusSchema),
    createdAt: v.optional(v.pipe(v.number(), v.integer())),
    lastMove: v.optional(v.string()),
    players: v.optional(GamePlayersSchema),
  }),
  v.object({
    fen: v.string(),
    lm: v.optional(v.string()),
    wc: v.pipe(v.number(), v.integer()),
    bc: v.pipe(v.number(), v.integer()),
  }),
])

export type MoveStreamEntrySchema = v.InferOutput<typeof MoveStreamEntrySchema>

export const MoveStreamSchema = v.array(MoveStreamEntrySchema)

export type MoveStreamSchema = v.InferOutput<typeof MoveStreamSchema>

export const TvGameSchema = v.object({
  user: LightUserSchema,
  rating: v.pipe(v.number(), v.integer()),
  gameId: v.string(),
  color: GameColorSchema,
})

export type TvGameSchema = v.InferOutput<typeof TvGameSchema>

export const TvFeedFeaturedSchema = v.object({
  t: v.pipe(
    v.literal('featured'),
    v.description(
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    ),
  ),
  d: v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('The game ID')),
      orientation: GameColorSchema,
      players: v.pipe(
        v.array(
          v.object({
            color: GameColorSchema,
            user: LightUserSchema,
            rating: v.pipe(v.number(), v.integer()),
            seconds: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("The player's remaining time in seconds"),
            ),
          }),
        ),
        v.length(2),
      ),
      fen: v.pipe(v.string(), v.description('The X-FEN of the current position')),
    }),
    v.description('The data of the message'),
  ),
})

export type TvFeedFeaturedSchema = v.InferOutput<typeof TvFeedFeaturedSchema>

export const TvFeedFenSchema = v.object({
  t: v.pipe(
    v.literal('fen'),
    v.description(
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    ),
  ),
  d: v.pipe(
    v.object({
      fen: v.pipe(v.string(), v.description('The X-FEN of the current position')),
      lm: v.pipe(
        v.string(),
        v.description(
          'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
        ),
      ),
      wc: v.pipe(v.pipe(v.number(), v.integer()), v.description("White's clock in seconds")),
      bc: v.pipe(v.pipe(v.number(), v.integer()), v.description("Black's clock in seconds")),
    }),
    v.description('The data of the message'),
  ),
})

export type TvFeedFenSchema = v.InferOutput<typeof TvFeedFenSchema>

export const TvFeedSchema = v.union([TvFeedFeaturedSchema, TvFeedFenSchema])

export type TvFeedSchema = v.InferOutput<typeof TvFeedSchema>

export const ClockSchema = v.object({
  limit: v.pipe(v.number(), v.integer()),
  increment: v.pipe(v.number(), v.integer()),
})

export type ClockSchema = v.InferOutput<typeof ClockSchema>

export const ArenaStatusSchema = v.pipe(
  v.union([v.literal(10), v.literal(20), v.literal(30)]),
  v.description('10: created, 20: started, 30: finished\n'),
)

export type ArenaStatusSchema = v.InferOutput<typeof ArenaStatusSchema>

export const ArenaPerfSchema = v.object({
  key: PerfTypeSchema,
  name: v.string(),
  position: v.pipe(v.number(), v.integer()),
  icon: v.optional(v.string()),
})

export type ArenaPerfSchema = v.InferOutput<typeof ArenaPerfSchema>

export const ArenaRatingObjSchema = v.object({
  perf: v.optional(PerfTypeSchema),
  rating: v.pipe(v.number(), v.integer()),
})

export type ArenaRatingObjSchema = v.InferOutput<typeof ArenaRatingObjSchema>

export const ArenaPositionSchema = v.union([
  v.strictObject({
    eco: v.string(),
    name: v.string(),
    fen: v.string(),
    url: v.pipe(v.string(), v.url()),
  }),
  v.strictObject({ name: v.literal('Custom position'), fen: v.string() }),
])

export type ArenaPositionSchema = v.InferOutput<typeof ArenaPositionSchema>

export const ArenaTournamentSchema = v.object({
  id: v.string(),
  createdBy: v.string(),
  system: v.literal('arena'),
  minutes: v.pipe(v.number(), v.integer()),
  clock: ClockSchema,
  rated: v.boolean(),
  fullName: v.string(),
  nbPlayers: v.pipe(v.number(), v.integer()),
  variant: VariantSchema,
  startsAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  finishesAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  secondsToStart: v.optional(v.pipe(v.number(), v.integer())),
  hasMaxRating: v.optional(v.boolean()),
  maxRating: v.optional(ArenaRatingObjSchema),
  minRating: v.optional(ArenaRatingObjSchema),
  minRatedGames: v.optional(v.partial(v.object({ nb: v.pipe(v.number(), v.integer()) }))),
  botsAllowed: v.optional(v.boolean()),
  minAccountAgeInDays: v.optional(v.pipe(v.number(), v.integer())),
  onlyTitled: v.optional(v.boolean()),
  teamMember: v.optional(v.string()),
  private: v.optional(v.boolean()),
  position: v.optional(ArenaPositionSchema),
  schedule: v.optional(v.partial(v.object({ freq: v.string(), speed: v.string() }))),
  teamBattle: v.optional(
    v.partial(v.object({ teams: v.array(v.string()), nbLeaders: v.pipe(v.number(), v.integer()) })),
  ),
  winner: v.optional(LightUserSchema),
})

export type ArenaTournamentSchema = v.InferOutput<typeof ArenaTournamentSchema>

export const ArenaTournamentsSchema = v.object({
  created: v.array(ArenaTournamentSchema),
  started: v.array(ArenaTournamentSchema),
  finished: v.array(ArenaTournamentSchema),
})

export type ArenaTournamentsSchema = v.InferOutput<typeof ArenaTournamentsSchema>

export const FromPositionFENSchema = v.pipe(
  v.optional(v.string(), 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  v.description(
    'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
  ),
)

export type FromPositionFENSchema = v.InferOutput<typeof FromPositionFENSchema>

export const VerdictSchema = v.object({ condition: v.string(), verdict: v.string() })

export type VerdictSchema = v.InferOutput<typeof VerdictSchema>

export const VerdictsSchema = v.object({ accepted: v.boolean(), list: v.array(VerdictSchema) })

export type VerdictsSchema = v.InferOutput<typeof VerdictsSchema>

export const ArenaSheetSchema = v.object({ scores: v.string(), fire: v.optional(v.boolean()) })

export type ArenaSheetSchema = v.InferOutput<typeof ArenaSheetSchema>

export const ArenaTournamentFullSchema = v.object({
  id: v.string(),
  fullName: v.string(),
  rated: v.optional(v.boolean()),
  spotlight: v.optional(v.partial(v.object({ headline: v.string() }))),
  berserkable: v.optional(v.boolean()),
  onlyTitled: v.optional(v.boolean()),
  clock: ClockSchema,
  minutes: v.optional(v.pipe(v.number(), v.integer())),
  createdBy: v.optional(v.string()),
  system: v.optional(v.string()),
  secondsToStart: v.optional(v.pipe(v.number(), v.integer())),
  secondsToFinish: v.optional(v.pipe(v.number(), v.integer())),
  isFinished: v.optional(v.boolean()),
  isRecentlyFinished: v.optional(v.boolean()),
  pairingsClosed: v.optional(v.boolean()),
  startsAt: v.optional(v.string()),
  nbPlayers: v.pipe(v.number(), v.integer()),
  verdicts: v.optional(VerdictsSchema),
  quote: v.optional(
    v.pipe(
      v.partial(v.object({ text: v.string(), author: v.string() })),
      v.description('The quote displayed on the tournament page'),
    ),
  ),
  greatPlayer: v.optional(
    v.partial(v.object({ name: v.string(), url: v.pipe(v.string(), v.url()) })),
  ),
  allowList: v.optional(
    v.pipe(v.array(v.string()), v.description('List of usernames allowed to join the tournament')),
  ),
  hasMaxRating: v.optional(v.boolean()),
  maxRating: v.optional(ArenaRatingObjSchema),
  minRating: v.optional(ArenaRatingObjSchema),
  minRatedGames: v.optional(v.partial(v.object({ nb: v.pipe(v.number(), v.integer()) }))),
  botsAllowed: v.optional(v.boolean()),
  minAccountAgeInDays: v.optional(v.pipe(v.number(), v.integer())),
  perf: v.optional(v.object({ icon: v.string(), key: v.string(), name: v.string() })),
  schedule: v.optional(v.object({ freq: v.string(), speed: v.string() })),
  description: v.optional(v.string()),
  variant: v.optional(v.string()),
  duels: v.optional(
    v.array(
      v.partial(
        v.object({
          id: v.string(),
          p: v.pipe(
            v.array(
              v.partial(
                v.object({
                  n: v.string(),
                  r: v.pipe(v.number(), v.integer()),
                  k: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.length(2),
          ),
        }),
      ),
    ),
  ),
  standing: v.optional(
    v.partial(
      v.object({
        page: v.pipe(v.number(), v.integer()),
        players: v.array(
          v.partial(
            v.object({
              name: v.string(),
              title: TitleSchema,
              patron: PatronSchema,
              patronColor: PatronColorSchema,
              flair: FlairSchema,
              rank: v.pipe(v.number(), v.integer()),
              rating: v.pipe(v.number(), v.integer()),
              score: v.pipe(v.number(), v.integer()),
              sheet: ArenaSheetSchema,
              realName: v.string(),
            }),
          ),
        ),
      }),
    ),
  ),
  featured: v.optional(
    v.partial(
      v.object({
        id: v.string(),
        fen: v.string(),
        orientation: v.string(),
        color: v.string(),
        lastMove: v.string(),
        white: v.partial(
          v.object({
            name: v.string(),
            id: v.string(),
            rank: v.pipe(v.number(), v.integer()),
            rating: v.pipe(v.number(), v.integer()),
          }),
        ),
        black: v.partial(
          v.object({
            name: v.string(),
            id: v.string(),
            rank: v.pipe(v.number(), v.integer()),
            rating: v.pipe(v.number(), v.integer()),
          }),
        ),
        c: v.partial(
          v.object({
            white: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("white's clock in seconds"),
            ),
            black: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("black's clock in seconds"),
            ),
          }),
        ),
      }),
    ),
  ),
  podium: v.optional(
    v.array(
      v.partial(
        v.object({
          name: v.string(),
          title: TitleSchema,
          patron: PatronSchema,
          patronColor: PatronColorSchema,
          flair: FlairSchema,
          rank: v.pipe(v.number(), v.integer()),
          rating: v.pipe(v.number(), v.integer()),
          score: v.pipe(v.number(), v.integer()),
          nb: v.partial(
            v.object({
              game: v.pipe(v.number(), v.integer()),
              berserk: v.pipe(v.number(), v.integer()),
              win: v.pipe(v.number(), v.integer()),
            }),
          ),
          performance: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  ),
  stats: v.optional(
    v.object({
      games: v.pipe(v.number(), v.integer()),
      moves: v.pipe(v.number(), v.integer()),
      whiteWins: v.pipe(v.number(), v.integer()),
      blackWins: v.pipe(v.number(), v.integer()),
      draws: v.pipe(v.number(), v.integer()),
      berserks: v.pipe(v.number(), v.integer()),
      averageRating: v.pipe(v.number(), v.integer()),
    }),
  ),
  myUsername: v.optional(v.string()),
})

export type ArenaTournamentFullSchema = v.InferOutput<typeof ArenaTournamentFullSchema>

export const ErrorSchema = v.object({
  error: v.pipe(v.string(), v.description('The cause of the error.')),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ArenaTournamentPlayerSchema = v.object({
  games: v.pipe(v.number(), v.integer()),
  score: v.pipe(v.number(), v.integer()),
  rank: v.pipe(v.number(), v.integer()),
  performance: v.optional(v.pipe(v.number(), v.integer())),
})

export type ArenaTournamentPlayerSchema = v.InferOutput<typeof ArenaTournamentPlayerSchema>

export const ArenaTournamentPlayedSchema = v.object({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export type ArenaTournamentPlayedSchema = v.InferOutput<typeof ArenaTournamentPlayedSchema>

export const SwissFromPositionFENSchema = v.pipe(
  v.optional(v.string(), 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  v.description(
    'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
  ),
)

export type SwissFromPositionFENSchema = v.InferOutput<typeof SwissFromPositionFENSchema>

export const SwissStatusSchema = v.pipe(
  v.picklist(['created', 'started', 'finished']),
  v.description('The current state of the swiss tournament'),
)

export type SwissStatusSchema = v.InferOutput<typeof SwissStatusSchema>

export const SwissTournamentSchema = v.object({
  id: v.string(),
  createdBy: v.string(),
  startsAt: v.string(),
  name: v.string(),
  clock: v.object({ limit: v.number(), increment: v.number() }),
  variant: v.string(),
  round: v.number(),
  nbRounds: v.number(),
  nbPlayers: v.number(),
  nbOngoing: v.number(),
  status: SwissStatusSchema,
  stats: v.optional(
    v.object({
      games: v.number(),
      whiteWins: v.number(),
      blackWins: v.number(),
      draws: v.number(),
      byes: v.number(),
      absences: v.number(),
      averageRating: v.number(),
    }),
  ),
  rated: v.boolean(),
  verdicts: VerdictsSchema,
  nextRound: v.optional(
    v.partial(
      v.object({
        at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        in: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of seconds until the next round starts.'),
        ),
      }),
    ),
  ),
})

export type SwissTournamentSchema = v.InferOutput<typeof SwissTournamentSchema>

export const SwissUnauthorisedEditSchema = v.partial(v.object({ error: v.string() }))

export type SwissUnauthorisedEditSchema = v.InferOutput<typeof SwissUnauthorisedEditSchema>

export const StudyPgnSchema = v.string()

export type StudyPgnSchema = v.InferOutput<typeof StudyPgnSchema>

export const StudyUserSelectionSchema = v.picklist([
  'nobody',
  'owner',
  'contributor',
  'member',
  'everyone',
])

export type StudyUserSelectionSchema = v.InferOutput<typeof StudyUserSelectionSchema>

export const StudyImportPgnChaptersSchema = v.partial(
  v.object({
    chapters: v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The chapter ID')),
          name: v.pipe(v.string(), v.description('The chapter name')),
          players: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.nullable(v.string()), v.description('The player name')),
                  rating: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The player rating'),
                  ),
                }),
              ),
            ),
            v.length(2),
          ),
          status: v.pipe(v.string(), v.description('The chapter status')),
        }),
      ),
    ),
    error: v.pipe(
      v.nullable(v.string()),
      v.description('An error message, if some of the games could not be imported.'),
    ),
  }),
)

export type StudyImportPgnChaptersSchema = v.InferOutput<typeof StudyImportPgnChaptersSchema>

export const StudyMetadataSchema = v.object({
  id: v.pipe(v.string(), v.description('The study ID')),
  name: v.pipe(v.string(), v.description('The study name')),
  createdAt: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The study creation date'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The study last update date'),
  ),
  topics: v.optional(
    v.pipe(v.array(v.string()), v.description('The list of topics for the study')),
  ),
})

export type StudyMetadataSchema = v.InferOutput<typeof StudyMetadataSchema>

export const FideTimeControlSchema = v.pipe(
  v.picklist(['standard', 'rapid', 'blitz']),
  v.description('FIDE rating category\n'),
)

export type FideTimeControlSchema = v.InferOutput<typeof FideTimeControlSchema>

export const BroadcastTourInfoSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description('Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n'),
      ),
      tc: v.pipe(
        v.string(),
        v.description('Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n'),
      ),
      fideTC: FideTimeControlSchema,
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
        ),
      ),
      location: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description('Tournament location'),
      ),
      players: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(120)),
        v.description('Mentioning up to 4 of the best players participating.\n'),
      ),
      website: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Official website. External website URL'),
      ),
      standings: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
        ),
      ),
      regulations: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('External URL to the official tournament regulations.\n'),
      ),
    }),
  ),
  v.description('Additional display information about the tournament'),
)

export type BroadcastTourInfoSchema = v.InferOutput<typeof BroadcastTourInfoSchema>

export const BroadcastTourSchema = v.object({
  id: v.string(),
  name: v.string(),
  slug: v.string(),
  createdAt: v.pipe(v.number(), v.integer()),
  dates: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.minLength(1),
        v.maxLength(2),
      ),
      v.description('Start and end dates of the tournament, as Unix timestamps in milliseconds'),
    ),
  ),
  info: v.optional(BroadcastTourInfoSchema),
  tier: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Used to designate featured tournaments on Lichess'),
    ),
  ),
  image: v.optional(v.pipe(v.string(), v.url())),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
      ),
    ),
  ),
  teamTable: v.optional(v.boolean()),
  showTeamScores: v.optional(v.boolean()),
  url: v.pipe(v.string(), v.url()),
  communityOwner: v.optional(LightUserSchema),
})

export type BroadcastTourSchema = v.InferOutput<typeof BroadcastTourSchema>

export const BroadcastCustomPointsSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(10))

export type BroadcastCustomPointsSchema = v.InferOutput<typeof BroadcastCustomPointsSchema>

export const BroadcastCustomPointsPerColorSchema = v.object({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export type BroadcastCustomPointsPerColorSchema = v.InferOutput<
  typeof BroadcastCustomPointsPerColorSchema
>

export const BroadcastCustomScoringSchema = v.pipe(
  v.object({
    white: BroadcastCustomPointsPerColorSchema,
    black: BroadcastCustomPointsPerColorSchema,
  }),
  v.description('Scoring overrides for wins or draws.'),
)

export type BroadcastCustomScoringSchema = v.InferOutput<typeof BroadcastCustomScoringSchema>

export const BroadcastRoundInfoSchema = v.object({
  id: v.string(),
  name: v.string(),
  slug: v.string(),
  createdAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  ongoing: v.optional(v.boolean()),
  startsAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  startsAfterPrevious: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The start date/time is unknown and the round will start automatically when the previous round completes',
      ),
    ),
  ),
  finishedAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  finished: v.optional(
    v.pipe(v.boolean(), v.description('Use finishedAt instead'), v.metadata({ deprecated: true })),
  ),
  url: v.pipe(v.string(), v.url()),
  rated: v.optional(
    v.pipe(v.boolean(), v.description('Whether the round is used for rating calculations')),
  ),
  customScoring: v.optional(BroadcastCustomScoringSchema),
})

export type BroadcastRoundInfoSchema = v.InferOutput<typeof BroadcastRoundInfoSchema>

export const BroadcastPhotosSchema = v.pipe(
  v.record(
    v.string(),
    v.object({
      small: v.pipe(v.string(), v.description('URL of a small (100x100) thumbnail of the photo')),
      medium: v.pipe(v.string(), v.description('URL of a medium (500x500) version of the photo')),
      credit: v.optional(
        v.pipe(
          v.string(),
          v.description('If set, then you should make it appear next to the photo'),
        ),
      ),
    }),
  ),
  v.description('Photos of players, when available. The object keys are FIDE IDs'),
)

export type BroadcastPhotosSchema = v.InferOutput<typeof BroadcastPhotosSchema>

export const BroadcastWithRoundsSchema = v.object({
  tour: BroadcastTourSchema,
  group: v.optional(v.string()),
  rounds: v.array(BroadcastRoundInfoSchema),
  defaultRoundId: v.optional(v.string()),
  photos: v.optional(BroadcastPhotosSchema),
})

export type BroadcastWithRoundsSchema = v.InferOutput<typeof BroadcastWithRoundsSchema>

export const BroadcastWithLastRoundSchema = v.partial(
  v.object({ group: v.string(), tour: BroadcastTourSchema, round: BroadcastRoundInfoSchema }),
)

export type BroadcastWithLastRoundSchema = v.InferOutput<typeof BroadcastWithLastRoundSchema>

export const BroadcastTopSchema = v.partial(
  v.object({
    active: v.array(BroadcastWithLastRoundSchema),
    upcoming: v.pipe(
      v.pipe(v.array(BroadcastWithLastRoundSchema), v.length(0)),
      v.metadata({ deprecated: true }),
    ),
    past: v.partial(
      v.object({
        currentPage: v.pipe(v.number(), v.integer()),
        maxPerPage: v.pipe(v.number(), v.integer()),
        currentPageResults: v.array(BroadcastWithLastRoundSchema),
        previousPage: v.nullable(v.pipe(v.number(), v.integer())),
        nextPage: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    ),
  }),
)

export type BroadcastTopSchema = v.InferOutput<typeof BroadcastTopSchema>

export const BroadcastByUserSchema = v.object({ tour: BroadcastTourSchema })

export type BroadcastByUserSchema = v.InferOutput<typeof BroadcastByUserSchema>

export const BroadcastTiebreakExtendedCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Extended tiebreak code'),
)

export type BroadcastTiebreakExtendedCodeSchema = v.InferOutput<
  typeof BroadcastTiebreakExtendedCodeSchema
>

export const BroadcastFormSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(80)),
    v.description('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
  ),
  info: v.optional(BroadcastTourInfoSchema),
  markdown: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20000)),
      v.description('Optional long description of the broadcast. Markdown is supported.\n'),
    ),
  ),
  showScores: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Show players scores based on game results\n'),
  ),
  showRatingDiffs: v.pipe(
    v.optional(v.boolean(), false),
    v.description("Show player's rating diffs\n"),
  ),
  teamTable: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n'),
  ),
  visibility: v.pipe(
    v.optional(v.picklist(['public', 'unlisted', 'private']), 'public'),
    v.description(
      'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
    ),
  ),
  players: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
      ),
    ),
  ),
  teams: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
      ),
    ),
  ),
  tier: v.optional(
    v.pipe(
      v.union([v.literal(3), v.literal(4), v.literal(5)]),
      v.description(
        'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
      ),
    ),
  ),
  tiebreaks: v.optional(v.pipe(v.array(BroadcastTiebreakExtendedCodeSchema), v.maxLength(5))),
  grouping: v.optional(
    v.pipe(
      v.partial(
        v.object({
          info: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Name of the group'),
                v.metadata({ examples: ['Chess Olympiad | Open'] }),
              ),
              tours: v.pipe(
                v.string(),
                v.description('A linebreak separated list of tournament IDs to group together.\n'),
                v.metadata({ examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'] }),
              ),
            }),
          ),
          scoreGroups: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                  ),
                  v.metadata({ examples: ['wYigbpXq,M5YHvpOX'] }),
                ),
              ),
              v.maxLength(10),
            ),
            v.description(
              "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            ),
          ),
        }),
      ),
      v.description('Group this broadcast along with others\n'),
    ),
  ),
})

export type BroadcastFormSchema = v.InferOutput<typeof BroadcastFormSchema>

export const BroadcastGroupTourSchema = v.object({
  id: v.string(),
  name: v.string(),
  active: v.boolean(),
  live: v.boolean(),
})

export type BroadcastGroupTourSchema = v.InferOutput<typeof BroadcastGroupTourSchema>

export const BroadcastGroupSchema = v.object({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  tours: v.array(BroadcastGroupTourSchema),
})

export type BroadcastGroupSchema = v.InferOutput<typeof BroadcastGroupSchema>

export const BroadcastWithRoundsAndFullGroupSchema = v.object({
  tour: BroadcastTourSchema,
  group: v.optional(BroadcastGroupSchema),
  rounds: v.array(BroadcastRoundInfoSchema),
  defaultRoundId: v.optional(v.string()),
  photos: v.optional(BroadcastPhotosSchema),
})

export type BroadcastWithRoundsAndFullGroupSchema = v.InferOutput<
  typeof BroadcastWithRoundsAndFullGroupSchema
>

export const BroadcastPlayerWithFedSchema = v.object({
  name: v.string(),
  title: v.optional(TitleSchema),
  rating: v.optional(v.pipe(v.number(), v.integer())),
  fideId: v.optional(v.pipe(v.number(), v.integer())),
  team: v.optional(v.string()),
  fed: v.optional(v.string()),
})

export type BroadcastPlayerWithFedSchema = v.InferOutput<typeof BroadcastPlayerWithFedSchema>

export const StatByFideTCSchema = v.partial(
  v.object({
    standard: v.pipe(v.number(), v.integer()),
    rapid: v.pipe(v.number(), v.integer()),
    blitz: v.pipe(v.number(), v.integer()),
  }),
)

export type StatByFideTCSchema = v.InferOutput<typeof StatByFideTCSchema>

export const BroadcastPlayerPerformanceSchema = v.record(
  v.string(),
  v.object({ rating: v.pipe(v.number(), v.integer()), isUncertain: v.boolean() }),
)

export type BroadcastPlayerPerformanceSchema = v.InferOutput<
  typeof BroadcastPlayerPerformanceSchema
>

export const BroadcastPlayerTiebreakSchema = v.object({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: v.string(),
  points: v.number(),
})

export type BroadcastPlayerTiebreakSchema = v.InferOutput<typeof BroadcastPlayerTiebreakSchema>

export const BroadcastPlayerEntrySchema = v.intersect([
  BroadcastPlayerWithFedSchema,
  v.partial(
    v.object({
      score: v.number(),
      played: v.pipe(v.number(), v.integer()),
      ratingDiffs: v.pipe(
        StatByFideTCSchema,
        v.description('Rating differences by FIDE time control.\n'),
      ),
      ratingsMap: v.pipe(
        StatByFideTCSchema,
        v.description("Player's ratings at the time of the tournament.\n"),
      ),
      performances: v.pipe(
        BroadcastPlayerPerformanceSchema,
        v.description('Performance ratings by FIDE time control.\n'),
      ),
      tiebreaks: v.pipe(v.array(BroadcastPlayerTiebreakSchema), v.maxLength(5)),
      rank: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
  ),
])

export type BroadcastPlayerEntrySchema = v.InferOutput<typeof BroadcastPlayerEntrySchema>

export const BroadcastPointStrSchema = v.picklist(['1', '1/2', '0'])

export type BroadcastPointStrSchema = v.InferOutput<typeof BroadcastPointStrSchema>

export const BroadcastGameEntrySchema = v.object({
  round: v.pipe(v.string(), v.description('ID of the round')),
  id: v.pipe(v.string(), v.description('The game ID. Analogous to chapterId.')),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  points: v.optional(BroadcastPointStrSchema),
  customPoints: v.optional(BroadcastCustomPointsSchema),
  ratingDiff: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The change in rating for the player as a result of this game'),
    ),
  ),
  fideTC: FideTimeControlSchema,
  ongoing: v.optional(v.boolean()),
})

export type BroadcastGameEntrySchema = v.InferOutput<typeof BroadcastGameEntrySchema>

export const BroadcastPlayerEntryWithFideAndGamesSchema = v.intersect([
  BroadcastPlayerEntrySchema,
  v.partial(
    v.object({
      fide: v.partial(
        v.object({
          year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of birth')),
          ratings: v.pipe(
            StatByFideTCSchema,
            v.description("Player's current ratings from the latest FIDE rating list."),
          ),
        }),
      ),
      games: v.pipe(
        v.array(BroadcastGameEntrySchema),
        v.description('List of games played by the player in the broadcast tournament'),
      ),
    }),
  ),
])

export type BroadcastPlayerEntryWithFideAndGamesSchema = v.InferOutput<
  typeof BroadcastPlayerEntryWithFideAndGamesSchema
>

export const BroadcastTeamPOVMatchEntrySchema = v.object({
  roundId: v.string(),
  opponent: v.pipe(v.string(), v.description('The name of the opposing team')),
  mp: v.optional(v.pipe(v.number(), v.description('Match points scored in this match'))),
  gp: v.optional(v.pipe(v.number(), v.description('Game points scored in this match'))),
  points: v.optional(BroadcastPointStrSchema),
})

export type BroadcastTeamPOVMatchEntrySchema = v.InferOutput<
  typeof BroadcastTeamPOVMatchEntrySchema
>

export const BroadcastTeamLeaderboardEntrySchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the team')),
  mp: v.pipe(v.number(), v.description('Total match points scored')),
  gp: v.pipe(v.number(), v.description('Total game points scored')),
  averageRating: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The average rating of the team's players"),
    ),
  ),
  matches: v.array(BroadcastTeamPOVMatchEntrySchema),
  players: v.pipe(
    v.array(BroadcastPlayerEntrySchema),
    v.description('Players who have played for the team and their overall score'),
  ),
})

export type BroadcastTeamLeaderboardEntrySchema = v.InferOutput<
  typeof BroadcastTeamLeaderboardEntrySchema
>

export const BroadcastRoundFormNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(80)),
  v.description('Name of the broadcast round.\nExample: `Round 1`\n'),
)

export type BroadcastRoundFormNameSchema = v.InferOutput<typeof BroadcastRoundFormNameSchema>

export const BroadcastRoundFormSchema = v.intersect([
  v.union([
    v.object({ name: BroadcastRoundFormNameSchema }),
    v.object({
      name: BroadcastRoundFormNameSchema,
      syncUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
        ),
      ),
      onlyRound: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
          v.description(
            'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
        ),
      ),
      slices: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
        ),
      ),
    }),
    v.object({
      name: BroadcastRoundFormNameSchema,
      syncUrls: v.pipe(
        v.string(),
        v.description(
          'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
        ),
      ),
      onlyRound: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
          v.description(
            'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
        ),
      ),
      slices: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
        ),
      ),
    }),
    v.object({
      name: BroadcastRoundFormNameSchema,
      syncIds: v.pipe(
        v.string(),
        v.description('Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n'),
      ),
    }),
    v.object({
      name: BroadcastRoundFormNameSchema,
      syncUsers: v.pipe(
        v.string(),
        v.description('Up to 100 Lichess usernames, separated by spaces\n'),
      ),
    }),
  ]),
  v.object({
    syncSource: v.pipe(
      v.optional(v.picklist(['push', 'url', 'urls', 'ids', 'users']), 'push'),
      v.description('Where the games come from.\n'),
    ),
    startsAt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1356998400070n),
        ),
        v.description(
          'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
        ),
      ),
    ),
    startsAfterPrevious: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'The start date is unknown, and the round will start automatically when the previous round completes.\n',
      ),
    ),
    delay: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
        v.description(
          "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
        ),
      ),
    ),
    status: v.pipe(
      v.optional(v.picklist(['new', 'started', 'finished']), 'new'),
      v.description(
        'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
      ),
    ),
    rated: v.pipe(
      v.optional(v.boolean(), true),
      v.description("Whether the round is used when calculating players' rating changes."),
    ),
    customScoring: v.optional(BroadcastCustomScoringSchema),
    teamCustomScoring: v.optional(
      v.pipe(
        BroadcastCustomPointsPerColorSchema,
        v.description('Scoring overrides for a team match win or draw.\n'),
      ),
    ),
    period: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(60)),
        v.description('(Only for Admins) Waiting time for each poll.\n'),
      ),
    ),
  }),
])

export type BroadcastRoundFormSchema = v.InferOutput<typeof BroadcastRoundFormSchema>

export const BroadcastRoundStudyInfoSchema = v.partial(
  v.object({
    writeable: v.pipe(
      v.boolean(),
      v.description('Whether the currently authenticated user has permission to update the study'),
    ),
    features: v.partial(
      v.object({
        chat: v.pipe(
          v.boolean(),
          v.description('Whether chat is enabled for the currently authenticated user'),
        ),
        computer: v.pipe(
          v.boolean(),
          v.description('Whether engine analysis is enabled for the currently authenticated user'),
        ),
        explorer: v.pipe(
          v.boolean(),
          v.description(
            'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
          ),
        ),
      }),
    ),
  }),
)

export type BroadcastRoundStudyInfoSchema = v.InferOutput<typeof BroadcastRoundStudyInfoSchema>

export const BroadcastRoundNewSchema = v.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastRoundNewSchema = v.InferOutput<typeof BroadcastRoundNewSchema>

export const BroadcastRoundGameSchema = v.object({
  id: v.string(),
  name: v.string(),
  fen: v.optional(v.string()),
  players: v.optional(
    v.array(
      v.partial(
        v.object({
          name: v.string(),
          title: TitleSchema,
          rating: v.pipe(v.number(), v.integer()),
          fideId: v.pipe(v.number(), v.integer()),
          fed: v.string(),
          clock: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  ),
  lastMove: v.optional(v.string()),
  check: v.optional(v.picklist(['+', '#'])),
  thinkTime: v.optional(v.pipe(v.number(), v.integer())),
  status: v.optional(
    v.pipe(v.picklist(['*', '1-0', '0-1', '½-½']), v.description('The result of the game')),
  ),
})

export type BroadcastRoundGameSchema = v.InferOutput<typeof BroadcastRoundGameSchema>

export const BroadcastRoundSchema = v.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: v.array(BroadcastRoundGameSchema),
  group: v.optional(BroadcastGroupSchema),
  isSubscribed: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates if the user making the request is subscribed to the broadcast'),
    ),
  ),
  photos: BroadcastPhotosSchema,
})

export type BroadcastRoundSchema = v.InferOutput<typeof BroadcastRoundSchema>

export const BroadcastPgnPushTagsSchema = v.record(v.string(), v.string())

export type BroadcastPgnPushTagsSchema = v.InferOutput<typeof BroadcastPgnPushTagsSchema>

export const BroadcastPgnPushSchema = v.object({
  games: v.array(
    v.object({
      tags: BroadcastPgnPushTagsSchema,
      moves: v.optional(v.pipe(v.number(), v.integer())),
      error: v.optional(v.string()),
    }),
  ),
})

export type BroadcastPgnPushSchema = v.InferOutput<typeof BroadcastPgnPushSchema>

export const BroadcastPgnSchema = v.string()

export type BroadcastPgnSchema = v.InferOutput<typeof BroadcastPgnSchema>

export const BroadcastMyRoundSchema = v.object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastMyRoundSchema = v.InferOutput<typeof BroadcastMyRoundSchema>

export const FIDEPlayerPhotoSchema = v.object({
  small: v.pipe(v.string(), v.description('URL of a small (100x100) thumbnail of the photo')),
  medium: v.pipe(v.string(), v.description('URL of a medium (500x500) version of the photo')),
  credit: v.optional(
    v.pipe(v.string(), v.description('If set, then you should make it appear next to the photo')),
  ),
})

export type FIDEPlayerPhotoSchema = v.InferOutput<typeof FIDEPlayerPhotoSchema>

export const FIDEPlayerSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  name: v.string(),
  title: v.optional(TitleSchema),
  federation: v.string(),
  year: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  inactive: v.optional(v.pipe(v.number(), v.integer())),
  standard: v.optional(v.pipe(v.number(), v.integer())),
  rapid: v.optional(v.pipe(v.number(), v.integer())),
  blitz: v.optional(v.pipe(v.number(), v.integer())),
  gender: v.optional(
    v.pipe(v.picklist(['M', 'F']), v.description('FIDE uses mandatory binary gender.')),
  ),
  photo: v.optional(FIDEPlayerPhotoSchema),
})

export type FIDEPlayerSchema = v.InferOutput<typeof FIDEPlayerSchema>

export const FIDEPlayerRatingsSchema = v.pipe(
  v.object({
    standard: v.array(v.number()),
    rapid: v.array(v.number()),
    blitz: v.array(v.number()),
  }),
  v.description(
    "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
  ),
)

export type FIDEPlayerRatingsSchema = v.InferOutput<typeof FIDEPlayerRatingsSchema>

export const SimulSchema = v.object({
  id: v.string(),
  host: v.intersect([
    LightUserSchema,
    v.partial(
      v.object({
        rating: v.pipe(v.number(), v.integer()),
        provisional: v.boolean(),
        gameId: v.string(),
        online: v.boolean(),
      }),
    ),
  ]),
  name: v.string(),
  fullName: v.string(),
  variants: v.array(
    v.partial(v.object({ key: VariantKeySchema, icon: v.string(), name: v.string() })),
  ),
  isCreated: v.boolean(),
  isFinished: v.boolean(),
  isRunning: v.boolean(),
  text: v.optional(v.string()),
  estimatedStartAt: v.optional(v.pipe(v.number(), v.integer())),
  startedAt: v.optional(v.pipe(v.number(), v.integer())),
  finishedAt: v.optional(v.pipe(v.number(), v.integer())),
  nbApplicants: v.pipe(v.number(), v.integer()),
  nbPairings: v.pipe(v.number(), v.integer()),
})

export type SimulSchema = v.InferOutput<typeof SimulSchema>

export const TeamSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.string()),
  flair: v.optional(FlairSchema),
  leader: v.optional(LightUserSchema),
  leaders: v.optional(v.array(LightUserSchema)),
  nbMembers: v.optional(v.pipe(v.number(), v.integer())),
  open: v.optional(v.boolean()),
  joined: v.optional(v.boolean()),
  requested: v.optional(v.boolean()),
})

export type TeamSchema = v.InferOutput<typeof TeamSchema>

export const TeamPaginatorJsonSchema = v.object({
  currentPage: v.pipe(v.number(), v.integer()),
  maxPerPage: v.pipe(v.number(), v.integer()),
  currentPageResults: v.array(TeamSchema),
  previousPage: v.nullable(v.pipe(v.number(), v.integer())),
  nextPage: v.nullable(v.pipe(v.number(), v.integer())),
  nbResults: v.pipe(v.number(), v.integer()),
  nbPages: v.pipe(v.number(), v.integer()),
})

export type TeamPaginatorJsonSchema = v.InferOutput<typeof TeamPaginatorJsonSchema>

export const ArenaStatusNameSchema = v.pipe(
  v.picklist(['created', 'started', 'finished']),
  v.description('The current state of the arena tournament'),
)

export type ArenaStatusNameSchema = v.InferOutput<typeof ArenaStatusNameSchema>

export const TeamRequestSchema = v.object({
  teamId: v.string(),
  userId: v.string(),
  date: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
})

export type TeamRequestSchema = v.InferOutput<typeof TeamRequestSchema>

export const TeamRequestWithUserSchema = v.object({ request: TeamRequestSchema, user: UserSchema })

export type TeamRequestWithUserSchema = v.InferOutput<typeof TeamRequestWithUserSchema>

export const LightTeamSchema = v.object({
  id: v.string(),
  name: v.string(),
  flair: v.optional(FlairSchema),
})

export type LightTeamSchema = v.InferOutput<typeof LightTeamSchema>

export const TeamUpdateSchema = v.object({
  msg: v.object({
    id: v.string(),
    date: v.pipe(v.number(), v.integer()),
    sender: LightUserSchema,
    team: v.optional(LightTeamSchema),
    text: v.string(),
  }),
  seen: v.boolean(),
})

export type TeamUpdateSchema = v.InferOutput<typeof TeamUpdateSchema>

export const TeamUpdatesPagerSchema = v.object({
  currentPage: v.pipe(v.number(), v.integer()),
  maxPerPage: v.pipe(v.number(), v.integer()),
  currentPageResults: v.array(TeamUpdateSchema),
  previousPage: v.nullable(v.pipe(v.number(), v.integer())),
  nextPage: v.nullable(v.pipe(v.number(), v.integer())),
  nbResults: v.pipe(v.number(), v.integer()),
  nbPages: v.pipe(v.number(), v.integer()),
})

export type TeamUpdatesPagerSchema = v.InferOutput<typeof TeamUpdatesPagerSchema>

export const TeamUpdatesByTeamSchema = v.array(
  v.object({ team: LightTeamSchema, last: v.number(), unread: v.pipe(v.number(), v.integer()) }),
)

export type TeamUpdatesByTeamSchema = v.InferOutput<typeof TeamUpdatesByTeamSchema>

export const TeamUpdatesSchema = v.object({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesSchema = v.InferOutput<typeof TeamUpdatesSchema>

export const TeamUpdatesOfTeamSchema = v.object({
  team: LightTeamSchema,
  subscribed: v.boolean(),
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesOfTeamSchema = v.InferOutput<typeof TeamUpdatesOfTeamSchema>

export const CrosstableSchema = v.object({
  users: v.record(v.string(), v.number()),
  nbGames: v.pipe(v.number(), v.integer()),
})

export type CrosstableSchema = v.InferOutput<typeof CrosstableSchema>

export const LightUserOnlineSchema = v.intersect([
  LightUserSchema,
  v.partial(v.object({ online: v.boolean() })),
])

export type LightUserOnlineSchema = v.InferOutput<typeof LightUserOnlineSchema>

export const UserNoteSchema = v.partial(
  v.object({
    from: LightUserSchema,
    to: LightUserSchema,
    text: v.string(),
    date: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type UserNoteSchema = v.InferOutput<typeof UserNoteSchema>

export const GameEventOpponentSchema = v.union([
  v.object({
    id: v.string(),
    username: v.string(),
    rating: v.pipe(v.number(), v.integer()),
    ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.object({
    id: v.null(),
    username: v.string(),
    ai: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.'),
    ),
  }),
])

export type GameEventOpponentSchema = v.InferOutput<typeof GameEventOpponentSchema>

export const GameCompatSchema = v.partial(
  v.object({
    bot: v.pipe(v.boolean(), v.description('Compatible with Bot API')),
    board: v.pipe(v.boolean(), v.description('Compatible with Board API')),
  }),
)

export type GameCompatSchema = v.InferOutput<typeof GameCompatSchema>

export const GameEventInfoSchema = v.object({
  fullId: v.string(),
  gameId: v.string(),
  fen: v.optional(v.string()),
  color: v.optional(GameColorSchema),
  lastMove: v.optional(v.string()),
  source: v.optional(GameSourceSchema),
  status: v.optional(GameStatusSchema),
  variant: v.optional(VariantSchema),
  speed: v.optional(SpeedSchema),
  perf: v.optional(v.string()),
  rating: v.optional(v.pipe(v.number(), v.integer())),
  rated: v.optional(v.boolean()),
  hasMoved: v.optional(v.boolean()),
  opponent: v.optional(GameEventOpponentSchema),
  isMyTurn: v.optional(v.boolean()),
  secondsLeft: v.optional(v.pipe(v.number(), v.integer())),
  winner: v.optional(GameColorSchema),
  ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
  compat: v.optional(GameCompatSchema),
  id: v.optional(v.string()),
  tournamentId: v.optional(v.string()),
})

export type GameEventInfoSchema = v.InferOutput<typeof GameEventInfoSchema>

export const GameStartEventSchema = v.object({
  type: v.literal('gameStart'),
  game: GameEventInfoSchema,
})

export type GameStartEventSchema = v.InferOutput<typeof GameStartEventSchema>

export const GameFinishEventSchema = v.object({
  type: v.literal('gameFinish'),
  game: GameEventInfoSchema,
})

export type GameFinishEventSchema = v.InferOutput<typeof GameFinishEventSchema>

export const ChallengeStatusSchema = v.picklist([
  'created',
  'offline',
  'canceled',
  'declined',
  'accepted',
])

export type ChallengeStatusSchema = v.InferOutput<typeof ChallengeStatusSchema>

export const ChallengeUserSchema = v.object({
  id: v.string(),
  name: v.string(),
  rating: v.optional(v.pipe(v.number(), v.integer())),
  title: v.optional(TitleSchema),
  flair: v.optional(FlairSchema),
  patron: v.optional(PatronSchema),
  patronColor: v.optional(PatronColorSchema),
  provisional: v.optional(v.boolean()),
  online: v.optional(v.boolean()),
  lag: v.optional(v.pipe(v.number(), v.integer())),
})

export type ChallengeUserSchema = v.InferOutput<typeof ChallengeUserSchema>

export const TimeControlSchema = v.union([
  v.strictObject({
    type: v.literal('clock'),
    limit: v.optional(v.pipe(v.number(), v.integer())),
    increment: v.optional(v.pipe(v.number(), v.integer())),
    show: v.optional(v.string()),
  }),
  v.strictObject({
    type: v.literal('correspondence'),
    daysPerTurn: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.strictObject({ type: v.literal('unlimited') }),
])

export type TimeControlSchema = v.InferOutput<typeof TimeControlSchema>

export const ChallengeColorSchema = v.picklist(['white', 'black', 'random'])

export type ChallengeColorSchema = v.InferOutput<typeof ChallengeColorSchema>

export const ChallengeJsonSchema = v.object({
  id: v.string(),
  url: v.pipe(v.string(), v.url()),
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: v.union([ChallengeUserSchema, v.null()]),
  variant: VariantSchema,
  rated: v.boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: v.optional(GameColorSchema),
  perf: v.object({ icon: v.string(), name: v.string() }),
  direction: v.optional(v.picklist(['in', 'out'])),
  initialFen: v.optional(v.string()),
  rematchOf: v.optional(v.string()),
})

export type ChallengeJsonSchema = v.InferOutput<typeof ChallengeJsonSchema>

export const ChallengeEventSchema = v.object({
  type: v.literal('challenge'),
  challenge: ChallengeJsonSchema,
  compat: v.optional(GameCompatSchema),
})

export type ChallengeEventSchema = v.InferOutput<typeof ChallengeEventSchema>

export const ChallengeCanceledEventSchema = v.object({
  type: v.literal('challengeCanceled'),
  challenge: ChallengeJsonSchema,
})

export type ChallengeCanceledEventSchema = v.InferOutput<typeof ChallengeCanceledEventSchema>

export const ChallengeDeclinedJsonSchema = v.intersect([
  ChallengeJsonSchema,
  v.object({
    declineReason: v.pipe(
      v.string(),
      v.description('Human readable, possibly translated reason why the challenge was declined.'),
    ),
    declineReasonKey: v.pipe(
      v.picklist([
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
      ]),
      v.description('Untranslated, computer-matchable reason why the challenge was declined.'),
    ),
  }),
])

export type ChallengeDeclinedJsonSchema = v.InferOutput<typeof ChallengeDeclinedJsonSchema>

export const ChallengeDeclinedEventSchema = v.object({
  type: v.literal('challengeDeclined'),
  challenge: ChallengeDeclinedJsonSchema,
})

export type ChallengeDeclinedEventSchema = v.InferOutput<typeof ChallengeDeclinedEventSchema>

export const GameEventPlayerSchema = v.object({
  aiLevel: v.optional(v.pipe(v.number(), v.integer())),
  id: v.string(),
  name: v.string(),
  title: v.optional(v.union([TitleSchema, v.null()])),
  rating: v.optional(v.pipe(v.number(), v.integer())),
  ratingDiff: v.optional(v.pipe(v.number(), v.integer())),
  provisional: v.optional(v.boolean()),
})

export type GameEventPlayerSchema = v.InferOutput<typeof GameEventPlayerSchema>

export const GameStateEventSchema = v.object({
  type: v.literal('gameState'),
  moves: v.pipe(
    v.string(),
    v.description(
      'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
    ),
  ),
  wtime: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Integer of milliseconds White has left on the clock'),
  ),
  btime: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Integer of milliseconds Black has left on the clock'),
  ),
  winc: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Integer of White Fisher increment.'),
  ),
  binc: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Integer of Black Fisher increment.'),
  ),
  status: GameStatusNameSchema,
  winner: v.optional(v.pipe(GameColorSchema, v.description('Color of the winner, if any'))),
  wdraw: v.optional(
    v.pipe(v.boolean(), v.description('true if white is offering draw, else omitted')),
  ),
  bdraw: v.optional(
    v.pipe(v.boolean(), v.description('true if black is offering draw, else omitted')),
  ),
  wtakeback: v.optional(
    v.pipe(v.boolean(), v.description('true if white is proposing takeback, else omitted')),
  ),
  btakeback: v.optional(
    v.pipe(v.boolean(), v.description('true if black is proposing takeback, else omitted')),
  ),
  expiration: v.optional(
    v.pipe(
      v.object({
        idleMillis: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Milliseconds since the last move was played, or since the game started'),
        ),
        millisToMove: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Time each player has to make their first move, before the game is aborted',
          ),
        ),
      }),
      v.description("A game may be aborted if a player doesn't make their first move in time"),
    ),
  ),
})

export type GameStateEventSchema = v.InferOutput<typeof GameStateEventSchema>

export const GameFullEventSchema = v.object({
  type: v.literal('gameFull'),
  id: v.string(),
  variant: VariantSchema,
  clock: v.optional(
    v.partial(
      v.object({
        initial: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Initial time in milliseconds'),
        ),
        increment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Increment time in milliseconds'),
        ),
      }),
    ),
  ),
  speed: SpeedSchema,
  perf: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Translated perf name (e.g. "Classical" or "Blitz")')),
    }),
  ),
  rated: v.boolean(),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: v.optional(v.string(), 'startpos'),
  state: GameStateEventSchema,
  daysPerTurn: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('If the game is correspondence')),
  ),
  tournamentId: v.optional(v.string()),
})

export type GameFullEventSchema = v.InferOutput<typeof GameFullEventSchema>

export const ChatLineEventSchema = v.object({
  type: v.literal('chatLine'),
  room: v.picklist(['player', 'spectator']),
  username: v.string(),
  text: v.string(),
})

export type ChatLineEventSchema = v.InferOutput<typeof ChatLineEventSchema>

export const OpponentGoneEventSchema = v.object({
  type: v.literal('opponentGone'),
  gone: v.boolean(),
  claimWinInSeconds: v.optional(v.pipe(v.number(), v.integer())),
})

export type OpponentGoneEventSchema = v.InferOutput<typeof OpponentGoneEventSchema>

export const PlayerGameChatSchema = v.array(v.object({ text: v.string(), user: v.string() }))

export type PlayerGameChatSchema = v.InferOutput<typeof PlayerGameChatSchema>

export const ChallengeOpenJsonSchema = v.object({
  id: v.string(),
  url: v.pipe(v.string(), v.url()),
  status: ChallengeStatusSchema,
  challenger: v.null(),
  destUser: v.null(),
  variant: VariantSchema,
  rated: v.boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: v.optional(GameColorSchema),
  perf: v.partial(v.object({ icon: v.string(), name: v.string() })),
  initialFen: v.optional(v.string()),
  urlWhite: v.pipe(v.string(), v.url()),
  urlBlack: v.pipe(v.string(), v.url()),
  open: v.partial(
    v.object({
      userIds: v.pipe(
        v.pipe(v.array(v.string()), v.length(2)),
        v.description(
          'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
        ),
      ),
    }),
  ),
})

export type ChallengeOpenJsonSchema = v.InferOutput<typeof ChallengeOpenJsonSchema>

export const BulkPairingSchema = v.object({
  id: v.string(),
  games: v.array(v.partial(v.object({ id: v.string(), black: v.string(), white: v.string() }))),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: v.pipe(v.number(), v.integer()),
  pairedAt: v.nullable(v.pipe(v.number(), v.integer())),
  rated: v.boolean(),
  startClocksAt: v.nullable(v.pipe(v.number(), v.integer())),
  scheduledAt: v.pipe(v.number(), v.integer()),
})

export type BulkPairingSchema = v.InferOutput<typeof BulkPairingSchema>

export const CloudEvalSchema = v.object({
  depth: v.pipe(v.number(), v.integer()),
  fen: v.string(),
  knodes: v.pipe(v.number(), v.integer()),
  pvs: v.array(
    v.union([
      v.object({
        cp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Evaluation in centi-pawns, from White's point of view"),
        ),
        moves: v.pipe(
          v.string(),
          v.description(
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          ),
        ),
      }),
      v.object({
        mate: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Evaluation in moves to mate, from White's point of view"),
        ),
        moves: v.pipe(
          v.string(),
          v.description(
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          ),
        ),
      }),
    ]),
  ),
})

export type CloudEvalSchema = v.InferOutput<typeof CloudEvalSchema>

export const UciVariantSchema = v.optional(
  v.picklist([
    'chess',
    'crazyhouse',
    'antichess',
    'atomic',
    'horde',
    'kingofthehill',
    'racingkings',
    '3check',
  ]),
  'chess',
)

export type UciVariantSchema = v.InferOutput<typeof UciVariantSchema>

export const ExternalEngineSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique engine registration ID.')),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(200)),
    v.description('Display name of the engine.'),
  ),
  clientSecret: v.pipe(
    v.string(),
    v.description(
      'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
    ),
  ),
  userId: v.pipe(v.string(), v.description('The user this engine has been registered for.')),
  maxThreads: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)),
    v.description('Maximum number of available threads.'),
  ),
  maxHash: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)),
    v.description('Maximum available hash table size, in MiB.'),
  ),
  variants: v.pipe(v.array(UciVariantSchema), v.description('List of supported chess variants.')),
  providerData: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
      ),
    ),
  ),
})

export type ExternalEngineSchema = v.InferOutput<typeof ExternalEngineSchema>

export const ExternalEngineRegistrationSchema = v.object({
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
    v.pipe(v.array(UciVariantSchema), v.description('Optional list of supported chess variants.')),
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
})

export type ExternalEngineRegistrationSchema = v.InferOutput<
  typeof ExternalEngineRegistrationSchema
>

export const ExternalEngineWorkCommonSchema = v.object({
  sessionId: v.pipe(
    v.string(),
    v.description(
      'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
    ),
  ),
  threads: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Number of threads to use for analysis.'),
  ),
  hash: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Hash table size to use for analysis, in MiB.'),
  ),
  multiPv: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
    v.description('Requested number of principal variations.'),
  ),
  variant: UciVariantSchema,
  initialFen: v.pipe(v.string(), v.description('Initial position of the game.')),
  moves: v.pipe(
    v.array(v.string()),
    v.description('List of moves played from the initial position, in UCI notation.'),
  ),
})

export type ExternalEngineWorkCommonSchema = v.InferOutput<typeof ExternalEngineWorkCommonSchema>

export const ExternalEngineWorkSchema = v.union([
  v.intersect([
    v.object({
      movetime: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Amount of time to analyse the position, in milliseconds.'),
      ),
    }),
    ExternalEngineWorkCommonSchema,
  ]),
  v.intersect([
    v.object({
      depth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Analysis target depth'),
      ),
    }),
    ExternalEngineWorkCommonSchema,
  ]),
  v.intersect([
    v.object({
      nodes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Number of nodes to analyse in the position'),
      ),
    }),
    ExternalEngineWorkCommonSchema,
  ]),
])

export type ExternalEngineWorkSchema = v.InferOutput<typeof ExternalEngineWorkSchema>

export const OAuthErrorSchema = v.object({
  error: v.pipe(v.string(), v.description('The cause of the error.')),
  error_description: v.optional(
    v.pipe(v.string(), v.description('The reason why the request was rejected.')),
  ),
})

export type OAuthErrorSchema = v.InferOutput<typeof OAuthErrorSchema>

export const OpeningExplorerOpeningSchema = v.object({ eco: v.string(), name: v.string() })

export type OpeningExplorerOpeningSchema = v.InferOutput<typeof OpeningExplorerOpeningSchema>

export const OpeningExplorerGamePlayerSchema = v.object({
  name: v.string(),
  title: v.optional(v.pipe(v.string(), v.description('Title of the player, if any'))),
  rating: v.pipe(v.number(), v.integer()),
})

export type OpeningExplorerGamePlayerSchema = v.InferOutput<typeof OpeningExplorerGamePlayerSchema>

export const OpeningExplorerMastersGameSchema = v.object({
  id: v.string(),
  winner: v.union([GameColorSchema, v.null()]),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: v.pipe(v.number(), v.integer()),
  month: v.pipe(v.nullable(v.string()), v.description('Month of the game, if known')),
})

export type OpeningExplorerMastersGameSchema = v.InferOutput<
  typeof OpeningExplorerMastersGameSchema
>

export const OpeningExplorerMastersSchema = v.object({
  opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
  white: v.pipe(v.number(), v.integer()),
  draws: v.pipe(v.number(), v.integer()),
  black: v.pipe(v.number(), v.integer()),
  moves: v.array(
    v.object({
      uci: v.string(),
      san: v.string(),
      averageRating: v.pipe(v.number(), v.integer()),
      white: v.pipe(v.number(), v.integer()),
      draws: v.pipe(v.number(), v.integer()),
      black: v.pipe(v.number(), v.integer()),
      game: v.union([OpeningExplorerMastersGameSchema, v.null()]),
      opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
    }),
  ),
  topGames: v.array(v.intersect([v.object({ uci: v.string() }), OpeningExplorerMastersGameSchema])),
})

export type OpeningExplorerMastersSchema = v.InferOutput<typeof OpeningExplorerMastersSchema>

export const OpeningExplorerLichessGameSchema = v.object({
  id: v.string(),
  winner: v.union([GameColorSchema, v.null()]),
  speed: v.optional(SpeedSchema),
  mode: v.picklist(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: v.pipe(v.number(), v.integer()),
  month: v.string(),
})

export type OpeningExplorerLichessGameSchema = v.InferOutput<
  typeof OpeningExplorerLichessGameSchema
>

export const OpeningExplorerLichessSchema = v.object({
  opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
  white: v.pipe(v.number(), v.integer()),
  draws: v.pipe(v.number(), v.integer()),
  black: v.pipe(v.number(), v.integer()),
  moves: v.array(
    v.object({
      uci: v.string(),
      san: v.string(),
      averageRating: v.pipe(v.number(), v.integer()),
      white: v.pipe(v.number(), v.integer()),
      draws: v.pipe(v.number(), v.integer()),
      black: v.pipe(v.number(), v.integer()),
      game: v.union([OpeningExplorerLichessGameSchema, v.null()]),
      opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
    }),
  ),
  topGames: v.array(v.intersect([v.object({ uci: v.string() }), OpeningExplorerLichessGameSchema])),
  recentGames: v.array(
    v.intersect([v.object({ uci: v.string() }), OpeningExplorerLichessGameSchema]),
  ),
  history: v.optional(
    v.pipe(
      v.array(
        v.object({
          month: v.string(),
          white: v.pipe(v.number(), v.integer()),
          draws: v.pipe(v.number(), v.integer()),
          black: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.description('Only with `history=true`'),
    ),
  ),
})

export type OpeningExplorerLichessSchema = v.InferOutput<typeof OpeningExplorerLichessSchema>

export const OpeningExplorerPlayerGameSchema = v.object({
  id: v.string(),
  winner: v.union([GameColorSchema, v.null()]),
  speed: SpeedSchema,
  mode: v.picklist(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: v.pipe(v.number(), v.integer()),
  month: v.string(),
})

export type OpeningExplorerPlayerGameSchema = v.InferOutput<typeof OpeningExplorerPlayerGameSchema>

export const OpeningExplorerPlayerSchema = v.object({
  opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
  queuePosition: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Waiting for other players to be indexed first'),
  ),
  white: v.pipe(v.number(), v.integer()),
  draws: v.pipe(v.number(), v.integer()),
  black: v.pipe(v.number(), v.integer()),
  moves: v.array(
    v.object({
      uci: v.string(),
      san: v.string(),
      averageOpponentRating: v.pipe(v.number(), v.integer()),
      performance: v.pipe(v.number(), v.integer()),
      white: v.pipe(v.number(), v.integer()),
      draws: v.pipe(v.number(), v.integer()),
      black: v.pipe(v.number(), v.integer()),
      game: v.union([OpeningExplorerPlayerGameSchema, v.null()]),
      opening: v.union([OpeningExplorerOpeningSchema, v.null()]),
    }),
  ),
  recentGames: v.array(
    v.intersect([v.object({ uci: v.string() }), OpeningExplorerPlayerGameSchema]),
  ),
})

export type OpeningExplorerPlayerSchema = v.InferOutput<typeof OpeningExplorerPlayerSchema>

export const TablebaseMoveSchema = v.object({
  uci: v.string(),
  san: v.string(),
  category: v.picklist([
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
  dtz: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  precise_dtz: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dtc: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dtm: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dtw: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  zeroing: v.optional(v.boolean()),
  conversion: v.optional(v.boolean()),
  checkmate: v.optional(v.boolean()),
  stalemate: v.optional(v.boolean()),
  variant_win: v.optional(v.boolean()),
  variant_loss: v.optional(v.boolean()),
  insufficient_material: v.optional(v.boolean()),
})

export type TablebaseMoveSchema = v.InferOutput<typeof TablebaseMoveSchema>

export const TablebaseJsonSchema = v.object({
  category: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
    ),
  ),
  dtz: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
      ),
    ),
  ),
  precise_dtz: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
      ),
    ),
  ),
  dtc: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
      ),
    ),
  ),
  dtm: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
      ),
    ),
  ),
  dtw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
      ),
    ),
  ),
  checkmate: v.optional(v.boolean()),
  stalemate: v.optional(v.boolean()),
  variant_win: v.optional(v.pipe(v.boolean(), v.description('Only in chess variants'))),
  variant_loss: v.optional(v.pipe(v.boolean(), v.description('Only in chess variants'))),
  insufficient_material: v.optional(v.boolean()),
  moves: v.pipe(
    v.array(TablebaseMoveSchema),
    v.description('Information about legal moves, best first'),
  ),
})

export type TablebaseJsonSchema = v.InferOutput<typeof TablebaseJsonSchema>
