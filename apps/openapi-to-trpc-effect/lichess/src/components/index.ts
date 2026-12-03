import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const FlairSchema = Schema.String.annotate({
  description:
    'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
})

export type FlairSchema = Schema.Schema.Type<typeof FlairSchema>

export const TitleSchema = Schema.Literals([
  'GM',
  'WGM',
  'IM',
  'WIM',
  'FM',
  'WFM',
  'NM',
  'CM',
  'WCM',
  'WNM',
  'LM',
  'BOT',
]).annotate({ description: 'only appears if the user is a titled player or a bot user' })

export type TitleSchema = Schema.Schema.Type<typeof TitleSchema>

export const PatronSchema = Schema.Boolean.annotate({
  description: 'Use patronColor value instead to determine if player is a patron.\n',
  jsonSchemaDeprecated: true,
})

export type PatronSchema = Schema.Schema.Type<typeof PatronSchema>

export const PatronColorSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10),
).annotate({
  description:
    'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
})

export type PatronColorSchema = Schema.Schema.Type<typeof PatronColorSchema>

export const TopUserSchema = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  perfs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        rating: Schema.Number.check(Schema.isInt()),
        progress: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  title: Schema.optionalKey(TitleSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  online: Schema.optionalKey(Schema.Boolean),
})

export type TopUserSchema = Schema.Schema.Type<typeof TopUserSchema>

export const PerfTop10Schema = Schema.Array(TopUserSchema).check(Schema.isBetweenLength(10, 10))

export type PerfTop10Schema = Schema.Schema.Type<typeof PerfTop10Schema>

export const Top10sSchema = Schema.Struct({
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

export type Top10sSchema = Schema.Schema.Type<typeof Top10sSchema>

export const LeaderboardSchema = Schema.Struct({ users: Schema.Array(TopUserSchema) })

export type LeaderboardSchema = Schema.Schema.Type<typeof LeaderboardSchema>

export const PerfSchema = Schema.Struct({
  games: Schema.Number.check(Schema.isInt()),
  rating: Schema.Number.check(Schema.isInt()),
  rd: Schema.Number.check(Schema.isInt()).annotate({ description: 'rating deviation' }),
  prog: Schema.Number.check(Schema.isInt()),
  prov: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
    }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'global lichess ranking, only appears for recently active players',
    }),
  ),
})

export type PerfSchema = Schema.Schema.Type<typeof PerfSchema>

export const PuzzleModePerfSchema = Schema.Struct({
  runs: Schema.Number.check(Schema.isInt()),
  score: Schema.Number.check(Schema.isInt()),
})

export type PuzzleModePerfSchema = Schema.Schema.Type<typeof PuzzleModePerfSchema>

export const PerfsSchema = Schema.Struct({
  chess960: Schema.optionalKey(PerfSchema),
  atomic: Schema.optionalKey(PerfSchema),
  racingKings: Schema.optionalKey(PerfSchema),
  ultraBullet: Schema.optionalKey(PerfSchema),
  blitz: Schema.optionalKey(PerfSchema),
  kingOfTheHill: Schema.optionalKey(PerfSchema),
  threeCheck: Schema.optionalKey(PerfSchema),
  antichess: Schema.optionalKey(PerfSchema),
  crazyhouse: Schema.optionalKey(PerfSchema),
  bullet: Schema.optionalKey(PerfSchema),
  correspondence: Schema.optionalKey(PerfSchema),
  horde: Schema.optionalKey(PerfSchema),
  puzzle: Schema.optionalKey(PerfSchema),
  classical: Schema.optionalKey(PerfSchema),
  rapid: Schema.optionalKey(PerfSchema),
  storm: Schema.optionalKey(PuzzleModePerfSchema),
  racer: Schema.optionalKey(PuzzleModePerfSchema),
  streak: Schema.optionalKey(PuzzleModePerfSchema),
})

export type PerfsSchema = Schema.Schema.Type<typeof PerfsSchema>

export const ProfileSchema = Schema.Struct({
  flag: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bio: Schema.optionalKey(Schema.String),
  realName: Schema.optionalKey(Schema.String),
  fideRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  uscfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  ecfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  cfcRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  rcfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  dsbRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  links: Schema.optionalKey(Schema.String),
})

export type ProfileSchema = Schema.Schema.Type<typeof ProfileSchema>

export const PlayTimeSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()),
  tv: Schema.Number.check(Schema.isInt()),
  human: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PlayTimeSchema = Schema.Schema.Type<typeof PlayTimeSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  perfs: Schema.optionalKey(PerfsSchema),
  title: Schema.optionalKey(TitleSchema),
  flair: Schema.optionalKey(FlairSchema),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "only appears if a user's account is closed" }),
  ),
  tosViolation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
    }),
  ),
  profile: Schema.optionalKey(ProfileSchema),
  seenAt: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  playTime: Schema.optionalKey(PlayTimeSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  verified: Schema.optionalKey(Schema.Boolean),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const CountSchema = Schema.Struct({
  all: Schema.Number.check(Schema.isInt()),
  rated: Schema.Number.check(Schema.isInt()),
  ai: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  draw: Schema.Number.check(Schema.isInt()),
  drawH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  loss: Schema.Number.check(Schema.isInt()),
  lossH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  win: Schema.Number.check(Schema.isInt()),
  winH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bookmark: Schema.Number.check(Schema.isInt()),
  playing: Schema.Number.check(Schema.isInt()),
  import: Schema.Number.check(Schema.isInt()),
  me: Schema.Number.check(Schema.isInt()),
})

export type CountSchema = Schema.Schema.Type<typeof CountSchema>

export const UserStreamerSchema = Schema.Struct({
  twitch: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  youtube: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export type UserStreamerSchema = Schema.Schema.Type<typeof UserStreamerSchema>

export const UserExtendedSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    playing: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    count: Schema.optionalKey(CountSchema),
    streaming: Schema.optionalKey(Schema.Boolean),
    streamer: Schema.optionalKey(UserStreamerSchema),
    followable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    following: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    blocking: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    fideId: Schema.optionalKey(Schema.Number),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type UserExtendedSchema = Schema.Schema.Type<typeof UserExtendedSchema>

export const PerfTypeSchema = Schema.Literals([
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

export type PerfTypeSchema = Schema.Schema.Type<typeof PerfTypeSchema>

export const RatingHistoryEntrySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Union([Schema.Literal('puzzle'), PerfTypeSchema])),
  points: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.Number.check(Schema.isInt()))
        .check(Schema.isBetweenLength(4, 4))
        .annotate({ description: '[year, month, day, rating]' }),
    ),
  ),
})

export type RatingHistoryEntrySchema = Schema.Schema.Type<typeof RatingHistoryEntrySchema>

export const RatingHistorySchema = Schema.Array(RatingHistoryEntrySchema)

export type RatingHistorySchema = Schema.Schema.Type<typeof RatingHistorySchema>

export const LightUserSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  flair: Schema.optionalKey(FlairSchema),
  title: Schema.optionalKey(TitleSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
})

export type LightUserSchema = Schema.Schema.Type<typeof LightUserSchema>

export const PerfStatSchema = Schema.Struct({
  user: Schema.Struct({ name: Schema.String }),
  perf: Schema.Struct({
    glicko: Schema.optionalKey(
      Schema.Struct({
        rating: Schema.optionalKey(Schema.Number),
        deviation: Schema.optionalKey(Schema.Number),
        provisional: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  rank: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  percentile: Schema.Number,
  stat: Schema.Struct({
    highest: Schema.optionalKey(
      Schema.Struct({
        int: Schema.Number.check(Schema.isInt()),
        at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: Schema.String,
      }),
    ),
    lowest: Schema.optionalKey(
      Schema.Struct({
        int: Schema.Number.check(Schema.isInt()),
        at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: Schema.String,
      }),
    ),
    bestWins: Schema.Struct({
      results: Schema.Array(
        Schema.Struct({
          opRating: Schema.Number.check(Schema.isInt()),
          opId: LightUserSchema,
          at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: Schema.String,
        }),
      ),
    }),
    worstLosses: Schema.Struct({
      results: Schema.Array(
        Schema.Struct({
          opRating: Schema.Number.check(Schema.isInt()),
          opId: LightUserSchema,
          at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: Schema.String,
        }),
      ),
    }),
    count: Schema.Struct({
      all: Schema.Number.check(Schema.isInt()),
      rated: Schema.Number.check(Schema.isInt()),
      win: Schema.Number.check(Schema.isInt()),
      loss: Schema.Number.check(Schema.isInt()),
      draw: Schema.Number.check(Schema.isInt()),
      tour: Schema.Number.check(Schema.isInt()),
      berserk: Schema.Number.check(Schema.isInt()),
      opAvg: Schema.Number,
      seconds: Schema.Number.check(Schema.isInt()),
      disconnects: Schema.Number.check(Schema.isInt()),
    }),
    resultStreak: Schema.Struct({
      win: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      loss: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Struct({ at: Schema.String, gameId: Schema.String })),
          to: Schema.optionalKey(Schema.Struct({ at: Schema.String, gameId: Schema.String })),
        }),
      }),
    }),
    playStreak: Schema.Struct({
      nb: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      time: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      lastDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  }),
})

export type PerfStatSchema = Schema.Schema.Type<typeof PerfStatSchema>

export const UserActivityScoreSchema = Schema.Struct({
  win: Schema.Number.check(Schema.isInt()),
  loss: Schema.Number.check(Schema.isInt()),
  draw: Schema.Number.check(Schema.isInt()),
  rp: Schema.Struct({
    before: Schema.Number.check(Schema.isInt()),
    after: Schema.Number.check(Schema.isInt()),
  }),
})

export type UserActivityScoreSchema = Schema.Schema.Type<typeof UserActivityScoreSchema>

export const GameColorSchema = Schema.Literals(['white', 'black'])

export type GameColorSchema = Schema.Schema.Type<typeof GameColorSchema>

export const VariantKeySchema = Schema.Literals([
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
]).pipe(Schema.withDecodingDefault(Effect.succeed('standard')))

export type VariantKeySchema = Schema.Schema.Type<typeof VariantKeySchema>

export const UserActivityCorrespondenceGameSchema = Schema.Struct({
  id: Schema.String,
  color: GameColorSchema,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  variant: Schema.optionalKey(VariantKeySchema),
  speed: Schema.optionalKey(Schema.Literal('correspondence')),
  perf: Schema.optionalKey(Schema.Literal('correspondence')),
  rated: Schema.optionalKey(Schema.Boolean),
  opponent: Schema.Union([
    Schema.Struct({ aiLevel: Schema.Number.check(Schema.isInt()) }),
    Schema.Struct({ user: Schema.String, rating: Schema.Number.check(Schema.isInt()) }),
  ]),
})

export type UserActivityCorrespondenceGameSchema = Schema.Schema.Type<
  typeof UserActivityCorrespondenceGameSchema
>

export const UserActivityFollowListSchema = Schema.Struct({
  ids: Schema.Array(Schema.String),
  nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserActivityFollowListSchema = Schema.Schema.Type<typeof UserActivityFollowListSchema>

export const UserActivitySchema = Schema.Struct({
  interval: Schema.Struct({
    start: Schema.Number.check(Schema.isInt()),
    end: Schema.Number.check(Schema.isInt()),
  }),
  games: Schema.optionalKey(
    Schema.Struct({
      chess960: Schema.optionalKey(UserActivityScoreSchema),
      atomic: Schema.optionalKey(UserActivityScoreSchema),
      racingKings: Schema.optionalKey(UserActivityScoreSchema),
      ultraBullet: Schema.optionalKey(UserActivityScoreSchema),
      blitz: Schema.optionalKey(UserActivityScoreSchema),
      kingOfTheHill: Schema.optionalKey(UserActivityScoreSchema),
      bullet: Schema.optionalKey(UserActivityScoreSchema),
      correspondence: Schema.optionalKey(UserActivityScoreSchema),
      horde: Schema.optionalKey(UserActivityScoreSchema),
      puzzle: Schema.optionalKey(UserActivityScoreSchema),
      classical: Schema.optionalKey(UserActivityScoreSchema),
      rapid: Schema.optionalKey(UserActivityScoreSchema),
    }),
  ),
  puzzles: Schema.optionalKey(
    Schema.Struct({ score: Schema.optionalKey(UserActivityScoreSchema) }),
  ),
  storm: Schema.optionalKey(PuzzleModePerfSchema),
  racer: Schema.optionalKey(PuzzleModePerfSchema),
  streak: Schema.optionalKey(PuzzleModePerfSchema),
  tournaments: Schema.optionalKey(
    Schema.Struct({
      nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      best: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tournament: Schema.Struct({ id: Schema.String, name: Schema.String }),
            nbGames: Schema.Number.check(Schema.isInt()),
            score: Schema.Number.check(Schema.isInt()),
            rank: Schema.Number.check(Schema.isInt()),
            rankPercent: Schema.Number.check(Schema.isInt()),
          }),
        ),
      ),
    }),
  ),
  practice: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String,
        name: Schema.String,
        nbPositions: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  simuls: Schema.optionalKey(Schema.Array(Schema.String)),
  correspondenceMoves: Schema.optionalKey(
    Schema.Struct({
      nb: Schema.Number.check(Schema.isInt()),
      games: Schema.Array(UserActivityCorrespondenceGameSchema),
    }),
  ),
  correspondenceEnds: Schema.optionalKey(
    Schema.Struct({
      correspondence: Schema.Struct({
        score: UserActivityScoreSchema,
        games: Schema.Array(UserActivityCorrespondenceGameSchema),
      }),
    }),
  ),
  follows: Schema.optionalKey(
    Schema.Struct({
      in: Schema.optionalKey(UserActivityFollowListSchema),
      out: Schema.optionalKey(UserActivityFollowListSchema),
    }),
  ),
  studies: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.String, name: Schema.String })),
  ),
  teams: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        name: Schema.String,
        flair: Schema.optionalKey(FlairSchema),
      }),
    ),
  ),
  posts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        topicUrl: Schema.String,
        topicName: Schema.String,
        posts: Schema.Array(Schema.Struct({ url: Schema.String, text: Schema.String })),
      }),
    ),
  ),
  patron: Schema.optionalKey(Schema.Struct({ months: Schema.Number.check(Schema.isInt()) })),
  stream: Schema.optionalKey(Schema.Boolean),
})

export type UserActivitySchema = Schema.Schema.Type<typeof UserActivitySchema>

export const PuzzleAndGameSchema = Schema.Struct({
  game: Schema.StructWithRest(
    Schema.Struct({
      clock: Schema.String,
      id: Schema.String,
      perf: Schema.Struct({ key: PerfTypeSchema, name: Schema.String }),
      pgn: Schema.String,
      players: Schema.Array(
        Schema.Struct({
          color: GameColorSchema,
          flair: Schema.optionalKey(FlairSchema),
          id: Schema.String,
          name: Schema.String,
          patron: Schema.optionalKey(PatronSchema),
          patronColor: Schema.optionalKey(PatronColorSchema),
          rating: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(TitleSchema),
        }),
      ).check(Schema.isBetweenLength(2, 2)),
      rated: Schema.Boolean,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['clock', 'id', 'perf', 'pgn', 'players', 'rated'].includes(key),
      ),
    ),
  ),
  puzzle: Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String,
      initialPly: Schema.Number.check(Schema.isInt()),
      plays: Schema.Number.check(Schema.isInt()),
      rating: Schema.Number.check(Schema.isInt()),
      fen: Schema.optionalKey(Schema.String),
      lastMove: Schema.optionalKey(
        Schema.String.annotate({ description: 'In UCI format, e.g. "e2e4"' }),
      ),
      solution: Schema.Array(Schema.String),
      themes: Schema.Array(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'initialPly', 'plays', 'rating', 'fen', 'lastMove', 'solution', 'themes'].includes(
          key,
        ),
      ),
    ),
  ),
})

export type PuzzleAndGameSchema = Schema.Schema.Type<typeof PuzzleAndGameSchema>

export const PuzzleGlickoSchema = Schema.Struct({
  rating: Schema.optionalKey(Schema.Number),
  deviation: Schema.optionalKey(Schema.Number),
  provisional: Schema.optionalKey(Schema.Boolean),
})

export type PuzzleGlickoSchema = Schema.Schema.Type<typeof PuzzleGlickoSchema>

export const PuzzleBatchSelectSchema = Schema.Struct({
  puzzles: Schema.optionalKey(Schema.Array(PuzzleAndGameSchema)),
  glicko: Schema.optionalKey(PuzzleGlickoSchema),
})

export type PuzzleBatchSelectSchema = Schema.Schema.Type<typeof PuzzleBatchSelectSchema>

export const PuzzleBatchSolveRequestSchema = Schema.Struct({
  solutions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        win: Schema.optionalKey(Schema.Boolean),
        rated: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
})

export type PuzzleBatchSolveRequestSchema = Schema.Schema.Type<typeof PuzzleBatchSolveRequestSchema>

export const PuzzleBatchSolveResponseSchema = Schema.Struct({
  puzzles: Schema.optionalKey(Schema.Array(PuzzleAndGameSchema)),
  glicko: Schema.optionalKey(PuzzleGlickoSchema),
  rounds: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        win: Schema.optionalKey(Schema.Boolean),
        ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export type PuzzleBatchSolveResponseSchema = Schema.Schema.Type<
  typeof PuzzleBatchSolveResponseSchema
>

export const PuzzleActivitySchema = Schema.Struct({
  date: Schema.Number.check(Schema.isInt()),
  puzzle: Schema.Struct({
    fen: Schema.String,
    id: Schema.String,
    lastMove: Schema.String,
    plays: Schema.Number.check(Schema.isInt()),
    rating: Schema.Number.check(Schema.isInt()),
    solution: Schema.Array(Schema.String),
    themes: Schema.Array(Schema.String),
  }),
  win: Schema.Boolean,
})

export type PuzzleActivitySchema = Schema.Schema.Type<typeof PuzzleActivitySchema>

export const PuzzleReplaySchema = Schema.Struct({
  replay: Schema.Struct({
    days: Schema.Number.check(Schema.isInt()),
    theme: Schema.String,
    nb: Schema.Number.check(Schema.isInt()),
    remaining: Schema.Array(Schema.String),
  }),
  angle: Schema.Struct({ key: Schema.String, name: Schema.String, desc: Schema.String }),
})

export type PuzzleReplaySchema = Schema.Schema.Type<typeof PuzzleReplaySchema>

export const PuzzlePerformanceSchema = Schema.Struct({
  firstWins: Schema.Number.check(Schema.isInt()),
  nb: Schema.Number.check(Schema.isInt()),
  performance: Schema.Number.check(Schema.isInt()),
  puzzleRatingAvg: Schema.Number.check(Schema.isInt()),
  replayWins: Schema.Number.check(Schema.isInt()),
})

export type PuzzlePerformanceSchema = Schema.Schema.Type<typeof PuzzlePerformanceSchema>

export const PuzzleDashboardSchema = Schema.Struct({
  days: Schema.Number.check(Schema.isInt()),
  global: PuzzlePerformanceSchema,
  themes: Schema.Record(
    Schema.String,
    Schema.Struct({ results: PuzzlePerformanceSchema, theme: Schema.String }),
  ),
})

export type PuzzleDashboardSchema = Schema.Schema.Type<typeof PuzzleDashboardSchema>

export const PuzzleStormDashboardSchema = Schema.Struct({
  days: Schema.Array(
    Schema.Struct({
      _id: Schema.String,
      combo: Schema.Number.check(Schema.isInt()),
      errors: Schema.Number.check(Schema.isInt()),
      highest: Schema.Number.check(Schema.isInt()),
      moves: Schema.Number.check(Schema.isInt()),
      runs: Schema.Number.check(Schema.isInt()),
      score: Schema.Number.check(Schema.isInt()),
      time: Schema.Number.check(Schema.isInt()),
    }),
  ),
  high: Schema.Struct({
    allTime: Schema.Number.check(Schema.isInt()),
    day: Schema.Number.check(Schema.isInt()),
    month: Schema.Number.check(Schema.isInt()),
    week: Schema.Number.check(Schema.isInt()),
  }),
})

export type PuzzleStormDashboardSchema = Schema.Schema.Type<typeof PuzzleStormDashboardSchema>

export const PuzzleRacerSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type PuzzleRacerSchema = Schema.Schema.Type<typeof PuzzleRacerSchema>

export const PuzzleRaceResultsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the puzzle race' }),
  owner: Schema.String.annotate({ description: 'Owner of the puzzle race' }),
  players: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Player username' }),
      score: Schema.Number.check(Schema.isInt()).annotate({
        description: "Player's current score in the race",
      }),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'User ID. Missing if player is anonymous.' }),
      ),
      flair: Schema.optionalKey(Schema.String.annotate({ description: "User's flair icon" })),
      patron: Schema.optionalKey(PatronSchema),
      patronColor: Schema.optionalKey(PatronColorSchema),
    }),
  ).annotate({ description: 'List of players participating in the race' }),
  puzzles: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Puzzle ID' }),
      fen: Schema.String.annotate({ description: 'X-FEN position of the puzzle' }),
      line: Schema.String.annotate({ description: 'Solution moves sequence' }),
      rating: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Puzzle Glicko2 rating',
      }),
    }),
  ).annotate({ description: 'List of puzzles in the race' }),
  finishesAt: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Timestamp in milliseconds when the race finishes',
  }),
  startsAt: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Timestamp in milliseconds when the race started',
  }),
})

export type PuzzleRaceResultsSchema = Schema.Schema.Type<typeof PuzzleRaceResultsSchema>

export const NotFoundSchema = Schema.Struct({ error: Schema.String })

export type NotFoundSchema = Schema.Schema.Type<typeof NotFoundSchema>

export const UserPreferencesSchema = Schema.Struct({
  bgImg: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  is3d: Schema.optionalKey(Schema.Boolean),
  theme: Schema.optionalKey(
    Schema.Literals([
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
  ),
  pieceSet: Schema.optionalKey(
    Schema.Literals([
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
  ),
  theme3d: Schema.optionalKey(
    Schema.Literals([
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
  ),
  pieceSet3d: Schema.optionalKey(
    Schema.Literals([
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
  ),
  soundSet: Schema.optionalKey(
    Schema.Literals([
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
  ),
  blindfold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoQueen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = When premoving, 3 = Always',
    }),
  ),
  autoThreefold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Never, 2 = When time remaining < 30 seconds,  3 = Always',
    }),
  ),
  takeback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  moretime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  clockTenths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always',
    }),
  ),
  clockBar: Schema.optionalKey(Schema.Boolean),
  clockSound: Schema.optionalKey(Schema.Boolean),
  premove: Schema.optionalKey(Schema.Boolean),
  animation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = None, 1 = Fast, 2 = Normal, 3 = Slow',
    }),
  ),
  pieceNotation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Chess piece symbol, 1 = KQRBN Letter',
    }),
  ),
  captured: Schema.optionalKey(Schema.Boolean),
  follow: Schema.optionalKey(Schema.Boolean),
  highlight: Schema.optionalKey(Schema.Boolean),
  destination: Schema.optionalKey(Schema.Boolean),
  coords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares',
    }),
  ),
  replay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  challenge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  submitMove: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmResign: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Confirm resignation and draw offers, 0 = Do not confirm',
    }),
  ),
  insightShare: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  keyboardMove: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = input moves with the keyboard',
    }),
  ),
  voiceMove: Schema.optionalKey(Schema.Boolean),
  zen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = No, 1 = yes, 2 = in-game only',
    }),
  ),
  ratings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game',
    }),
  ),
  moveEvent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rookCastle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Move king two squares, 1 = Move king onto rook',
    }),
  ),
  flairs: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Show player flairs' })),
  sayGG: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description: '0 = No, 1 = When losing, 2 = When losing or drawing',
    }),
  ),
})

export type UserPreferencesSchema = Schema.Schema.Type<typeof UserPreferencesSchema>

export const OkSchema = Schema.Struct({ ok: Schema.Boolean })

export type OkSchema = Schema.Schema.Type<typeof OkSchema>

export const GamePgnSchema = Schema.String

export type GamePgnSchema = Schema.Schema.Type<typeof GamePgnSchema>

export const SpeedSchema = Schema.Literals([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
])

export type SpeedSchema = Schema.Schema.Type<typeof SpeedSchema>

export const GameStatusNameSchema = Schema.Literals([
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

export type GameStatusNameSchema = Schema.Schema.Type<typeof GameStatusNameSchema>

export const GamePlayerUserSchema = Schema.Struct({
  user: LightUserSchema,
  rating: Schema.Number.check(Schema.isInt()),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  provisional: Schema.optionalKey(Schema.Boolean),
  analysis: Schema.optionalKey(
    Schema.Struct({
      inaccuracy: Schema.Number.check(Schema.isInt()),
      mistake: Schema.Number.check(Schema.isInt()),
      blunder: Schema.Number.check(Schema.isInt()),
      acpl: Schema.Number.check(Schema.isInt()),
      accuracy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      phases: Schema.optionalKey(
        Schema.Struct({
          opening: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          middlegame: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          endgame: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  team: Schema.optionalKey(Schema.String),
  berserk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the player berserked. Only present in Arena tournament games.',
    }),
  ),
})

export type GamePlayerUserSchema = Schema.Schema.Type<typeof GamePlayerUserSchema>

export const GamePlayerAiSchema = Schema.Struct({
  aiLevel: Schema.Number.check(Schema.isInt()),
  analysis: Schema.optionalKey(
    Schema.Struct({
      inaccuracy: Schema.Number.check(Schema.isInt()),
      mistake: Schema.Number.check(Schema.isInt()),
      blunder: Schema.Number.check(Schema.isInt()),
      acpl: Schema.Number.check(Schema.isInt()),
      accuracy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({
  description:
    'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
})

export type GamePlayerAiSchema = Schema.Schema.Type<typeof GamePlayerAiSchema>

export const GamePlayersSchema = Schema.Struct({
  white: Schema.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
  black: Schema.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
})

export type GamePlayersSchema = Schema.Schema.Type<typeof GamePlayersSchema>

export const GameOpeningSchema = Schema.Struct({
  eco: Schema.String,
  name: Schema.String,
  ply: Schema.Number.check(Schema.isInt()),
})

export type GameOpeningSchema = Schema.Schema.Type<typeof GameOpeningSchema>

export const GameMoveAnalysisSchema = Schema.Struct({
  eval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Evaluation in centipawns' }),
  ),
  mate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of moves until forced mate',
    }),
  ),
  best: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Best move in UCI notation (only if played move was inaccurate)',
    }),
  ),
  variation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Best variation in SAN notation (only if played move was inaccurate)',
    }),
  ),
  judgment: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literals(['Inaccuracy', 'Mistake', 'Blunder'])),
      comment: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Judgment annotation (only if played move was inaccurate)' }),
  ),
})

export type GameMoveAnalysisSchema = Schema.Schema.Type<typeof GameMoveAnalysisSchema>

export const GameJsonSchema = Schema.Struct({
  id: Schema.String,
  rated: Schema.Boolean,
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: Schema.String,
  createdAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  lastMoveAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  status: GameStatusNameSchema,
  source: Schema.optionalKey(Schema.String),
  players: GamePlayersSchema,
  initialFen: Schema.optionalKey(Schema.String),
  winner: Schema.optionalKey(GameColorSchema),
  opening: Schema.optionalKey(GameOpeningSchema),
  moves: Schema.optionalKey(Schema.String),
  pgn: Schema.optionalKey(Schema.String),
  daysPerTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  analysis: Schema.optionalKey(Schema.Array(GameMoveAnalysisSchema)),
  arenaTour: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'The arena tournament the game is from' }),
  ),
  swissTour: Schema.optionalKey(
    Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
      description: 'The swiss tournament the game is from',
    }),
  ),
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.Number.check(Schema.isInt()),
      increment: Schema.Number.check(Schema.isInt()),
      totalTime: Schema.Number.check(Schema.isInt()),
    }),
  ),
  clocks: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  division: Schema.optionalKey(
    Schema.Struct({
      middle: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Ply at which the middlegame begins',
        }),
      ),
      end: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Ply at which the endgame begins',
        }),
      ),
    }),
  ),
})

export type GameJsonSchema = Schema.Schema.Type<typeof GameJsonSchema>

export const SpectatorGameChatSchema = Schema.Struct({
  lines: Schema.Array(Schema.Struct({ text: Schema.String, user: Schema.String })),
})

export type SpectatorGameChatSchema = Schema.Schema.Type<typeof SpectatorGameChatSchema>

export const GameStatusIdSchema = Schema.Literals([
  10, 20, 25, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 60,
])

export type GameStatusIdSchema = Schema.Schema.Type<typeof GameStatusIdSchema>

export const GameStreamGameSchema = Schema.Struct({
  id: Schema.String,
  rated: Schema.optionalKey(Schema.Boolean),
  variant: Schema.optionalKey(VariantKeySchema),
  speed: Schema.optionalKey(SpeedSchema),
  perf: Schema.optionalKey(PerfTypeSchema),
  createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(GameStatusIdSchema),
  statusName: Schema.optionalKey(GameStatusNameSchema),
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  players: Schema.optionalKey(
    Schema.Struct({
      white: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provisional: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      black: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provisional: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  winner: Schema.optionalKey(GameColorSchema),
})

export type GameStreamGameSchema = Schema.Schema.Type<typeof GameStreamGameSchema>

export const GameStreamSchema = Schema.Array(GameStreamGameSchema)

export type GameStreamSchema = Schema.Schema.Type<typeof GameStreamSchema>

export const GameSourceSchema = Schema.Literals([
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

export type GameSourceSchema = Schema.Schema.Type<typeof GameSourceSchema>

export const GameStatusSchema = Schema.Struct({
  id: GameStatusIdSchema,
  name: GameStatusNameSchema,
})

export type GameStatusSchema = Schema.Schema.Type<typeof GameStatusSchema>

export const VariantSchema = Schema.Struct({
  key: VariantKeySchema,
  name: Schema.String,
  short: Schema.optionalKey(Schema.String),
})

export type VariantSchema = Schema.Schema.Type<typeof VariantSchema>

export const MoveStreamEntrySchema = Schema.Union([
  Schema.Struct({
    id: Schema.String,
    variant: Schema.optionalKey(VariantSchema),
    speed: Schema.optionalKey(SpeedSchema),
    perf: Schema.optionalKey(PerfTypeSchema),
    rated: Schema.optionalKey(Schema.Boolean),
    initialFen: Schema.optionalKey(Schema.String),
    fen: Schema.optionalKey(Schema.String),
    player: Schema.optionalKey(GameColorSchema),
    turns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    startedAtTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    source: Schema.optionalKey(GameSourceSchema),
    status: Schema.optionalKey(GameStatusSchema),
    createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    lastMove: Schema.optionalKey(Schema.String),
    players: Schema.optionalKey(GamePlayersSchema),
  }),
  Schema.Struct({
    fen: Schema.String,
    lm: Schema.optionalKey(Schema.String),
    wc: Schema.Number.check(Schema.isInt()),
    bc: Schema.Number.check(Schema.isInt()),
  }),
])

export type MoveStreamEntrySchema = Schema.Schema.Type<typeof MoveStreamEntrySchema>

export const MoveStreamSchema = Schema.Array(MoveStreamEntrySchema)

export type MoveStreamSchema = Schema.Schema.Type<typeof MoveStreamSchema>

export const TvGameSchema = Schema.Struct({
  user: LightUserSchema,
  rating: Schema.Number.check(Schema.isInt()),
  gameId: Schema.String,
  color: GameColorSchema,
})

export type TvGameSchema = Schema.Schema.Type<typeof TvGameSchema>

export const TvFeedFeaturedSchema = Schema.Struct({
  t: Schema.Literal('featured').annotate({
    description:
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  }),
  d: Schema.Struct({
    id: Schema.String.annotate({ description: 'The game ID' }),
    orientation: GameColorSchema,
    players: Schema.Array(
      Schema.Struct({
        color: GameColorSchema,
        user: LightUserSchema,
        rating: Schema.Number.check(Schema.isInt()),
        seconds: Schema.Number.check(Schema.isInt()).annotate({
          description: "The player's remaining time in seconds",
        }),
      }),
    ).check(Schema.isBetweenLength(2, 2)),
    fen: Schema.String.annotate({ description: 'The X-FEN of the current position' }),
  }).annotate({ description: 'The data of the message' }),
})

export type TvFeedFeaturedSchema = Schema.Schema.Type<typeof TvFeedFeaturedSchema>

export const TvFeedFenSchema = Schema.Struct({
  t: Schema.Literal('fen').annotate({
    description:
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  }),
  d: Schema.Struct({
    fen: Schema.String.annotate({ description: 'The X-FEN of the current position' }),
    lm: Schema.String.annotate({
      description:
        'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
    }),
    wc: Schema.Number.check(Schema.isInt()).annotate({ description: "White's clock in seconds" }),
    bc: Schema.Number.check(Schema.isInt()).annotate({ description: "Black's clock in seconds" }),
  }).annotate({ description: 'The data of the message' }),
})

export type TvFeedFenSchema = Schema.Schema.Type<typeof TvFeedFenSchema>

export const TvFeedSchema = Schema.Union([TvFeedFeaturedSchema, TvFeedFenSchema])

export type TvFeedSchema = Schema.Schema.Type<typeof TvFeedSchema>

export const ClockSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt()),
  increment: Schema.Number.check(Schema.isInt()),
})

export type ClockSchema = Schema.Schema.Type<typeof ClockSchema>

export const ArenaStatusSchema = Schema.Literals([10, 20, 30]).annotate({
  description: '10: created, 20: started, 30: finished\n',
})

export type ArenaStatusSchema = Schema.Schema.Type<typeof ArenaStatusSchema>

export const ArenaPerfSchema = Schema.Struct({
  key: PerfTypeSchema,
  name: Schema.String,
  position: Schema.Number.check(Schema.isInt()),
  icon: Schema.optionalKey(Schema.String),
})

export type ArenaPerfSchema = Schema.Schema.Type<typeof ArenaPerfSchema>

export const ArenaRatingObjSchema = Schema.Struct({
  perf: Schema.optionalKey(PerfTypeSchema),
  rating: Schema.Number.check(Schema.isInt()),
})

export type ArenaRatingObjSchema = Schema.Schema.Type<typeof ArenaRatingObjSchema>

export const ArenaPositionSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      eco: Schema.String,
      name: Schema.String,
      fen: Schema.String,
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['eco', 'name', 'fen', 'url'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ name: Schema.Literal('Custom position'), fen: Schema.String }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'fen'].includes(key))),
  ),
])

export type ArenaPositionSchema = Schema.Schema.Type<typeof ArenaPositionSchema>

export const ArenaTournamentSchema = Schema.Struct({
  id: Schema.String,
  createdBy: Schema.String,
  system: Schema.Literal('arena'),
  minutes: Schema.Number.check(Schema.isInt()),
  clock: ClockSchema,
  rated: Schema.Boolean,
  fullName: Schema.String,
  nbPlayers: Schema.Number.check(Schema.isInt()),
  variant: VariantSchema,
  startsAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  finishesAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  secondsToStart: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hasMaxRating: Schema.optionalKey(Schema.Boolean),
  maxRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRatedGames: Schema.optionalKey(
    Schema.Struct({ nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  botsAllowed: Schema.optionalKey(Schema.Boolean),
  minAccountAgeInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  onlyTitled: Schema.optionalKey(Schema.Boolean),
  teamMember: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
  position: Schema.optionalKey(ArenaPositionSchema),
  schedule: Schema.optionalKey(
    Schema.Struct({
      freq: Schema.optionalKey(Schema.String),
      speed: Schema.optionalKey(Schema.String),
    }),
  ),
  teamBattle: Schema.optionalKey(
    Schema.Struct({
      teams: Schema.optionalKey(Schema.Array(Schema.String)),
      nbLeaders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  winner: Schema.optionalKey(LightUserSchema),
})

export type ArenaTournamentSchema = Schema.Schema.Type<typeof ArenaTournamentSchema>

export const ArenaTournamentsSchema = Schema.Struct({
  created: Schema.Array(ArenaTournamentSchema),
  started: Schema.Array(ArenaTournamentSchema),
  finished: Schema.Array(ArenaTournamentSchema),
})

export type ArenaTournamentsSchema = Schema.Schema.Type<typeof ArenaTournamentsSchema>

export const FromPositionFENSchema = Schema.String.pipe(
  Schema.withDecodingDefault(
    Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  ),
).annotate({
  description:
    'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
})

export type FromPositionFENSchema = Schema.Schema.Type<typeof FromPositionFENSchema>

export const VerdictSchema = Schema.Struct({ condition: Schema.String, verdict: Schema.String })

export type VerdictSchema = Schema.Schema.Type<typeof VerdictSchema>

export const VerdictsSchema = Schema.Struct({
  accepted: Schema.Boolean,
  list: Schema.Array(VerdictSchema),
})

export type VerdictsSchema = Schema.Schema.Type<typeof VerdictsSchema>

export const ArenaSheetSchema = Schema.Struct({
  scores: Schema.String,
  fire: Schema.optionalKey(Schema.Boolean),
})

export type ArenaSheetSchema = Schema.Schema.Type<typeof ArenaSheetSchema>

export const ArenaTournamentFullSchema = Schema.Struct({
  id: Schema.String,
  fullName: Schema.String,
  rated: Schema.optionalKey(Schema.Boolean),
  spotlight: Schema.optionalKey(Schema.Struct({ headline: Schema.optionalKey(Schema.String) })),
  berserkable: Schema.optionalKey(Schema.Boolean),
  onlyTitled: Schema.optionalKey(Schema.Boolean),
  clock: ClockSchema,
  minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  createdBy: Schema.optionalKey(Schema.String),
  system: Schema.optionalKey(Schema.String),
  secondsToStart: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  secondsToFinish: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isFinished: Schema.optionalKey(Schema.Boolean),
  isRecentlyFinished: Schema.optionalKey(Schema.Boolean),
  pairingsClosed: Schema.optionalKey(Schema.Boolean),
  startsAt: Schema.optionalKey(Schema.String),
  nbPlayers: Schema.Number.check(Schema.isInt()),
  verdicts: Schema.optionalKey(VerdictsSchema),
  quote: Schema.optionalKey(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'The quote displayed on the tournament page' }),
  ),
  greatPlayer: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  allowList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of usernames allowed to join the tournament',
    }),
  ),
  hasMaxRating: Schema.optionalKey(Schema.Boolean),
  maxRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRatedGames: Schema.optionalKey(
    Schema.Struct({ nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  botsAllowed: Schema.optionalKey(Schema.Boolean),
  minAccountAgeInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  perf: Schema.optionalKey(
    Schema.Struct({ icon: Schema.String, key: Schema.String, name: Schema.String }),
  ),
  schedule: Schema.optionalKey(Schema.Struct({ freq: Schema.String, speed: Schema.String })),
  description: Schema.optionalKey(Schema.String),
  variant: Schema.optionalKey(Schema.String),
  duels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        p: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              n: Schema.optionalKey(Schema.String),
              r: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              k: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ).check(Schema.isBetweenLength(2, 2)),
        ),
      }),
    ),
  ),
  standing: Schema.optionalKey(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      players: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(TitleSchema),
            patron: Schema.optionalKey(PatronSchema),
            patronColor: Schema.optionalKey(PatronColorSchema),
            flair: Schema.optionalKey(FlairSchema),
            rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            sheet: Schema.optionalKey(ArenaSheetSchema),
            realName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
  featured: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      fen: Schema.optionalKey(Schema.String),
      orientation: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      lastMove: Schema.optionalKey(Schema.String),
      white: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      black: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      c: Schema.optionalKey(
        Schema.Struct({
          white: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "white's clock in seconds",
            }),
          ),
          black: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "black's clock in seconds",
            }),
          ),
        }),
      ),
    }),
  ),
  podium: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(TitleSchema),
        patron: Schema.optionalKey(PatronSchema),
        patronColor: Schema.optionalKey(PatronColorSchema),
        flair: Schema.optionalKey(FlairSchema),
        rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        nb: Schema.optionalKey(
          Schema.Struct({
            game: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            berserk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        performance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  stats: Schema.optionalKey(
    Schema.Struct({
      games: Schema.Number.check(Schema.isInt()),
      moves: Schema.Number.check(Schema.isInt()),
      whiteWins: Schema.Number.check(Schema.isInt()),
      blackWins: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      berserks: Schema.Number.check(Schema.isInt()),
      averageRating: Schema.Number.check(Schema.isInt()),
    }),
  ),
  myUsername: Schema.optionalKey(Schema.String),
})

export type ArenaTournamentFullSchema = Schema.Schema.Type<typeof ArenaTournamentFullSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'The cause of the error.' }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const ArenaTournamentPlayerSchema = Schema.Struct({
  games: Schema.Number.check(Schema.isInt()),
  score: Schema.Number.check(Schema.isInt()),
  rank: Schema.Number.check(Schema.isInt()),
  performance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ArenaTournamentPlayerSchema = Schema.Schema.Type<typeof ArenaTournamentPlayerSchema>

export const ArenaTournamentPlayedSchema = Schema.Struct({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export type ArenaTournamentPlayedSchema = Schema.Schema.Type<typeof ArenaTournamentPlayedSchema>

export const SwissFromPositionFENSchema = Schema.String.pipe(
  Schema.withDecodingDefault(
    Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  ),
).annotate({
  description:
    'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
})

export type SwissFromPositionFENSchema = Schema.Schema.Type<typeof SwissFromPositionFENSchema>

export const SwissStatusSchema = Schema.Literals(['created', 'started', 'finished']).annotate({
  description: 'The current state of the swiss tournament',
})

export type SwissStatusSchema = Schema.Schema.Type<typeof SwissStatusSchema>

export const SwissTournamentSchema = Schema.Struct({
  id: Schema.String,
  createdBy: Schema.String,
  startsAt: Schema.String,
  name: Schema.String,
  clock: Schema.Struct({ limit: Schema.Number, increment: Schema.Number }),
  variant: Schema.String,
  round: Schema.Number,
  nbRounds: Schema.Number,
  nbPlayers: Schema.Number,
  nbOngoing: Schema.Number,
  status: SwissStatusSchema,
  stats: Schema.optionalKey(
    Schema.Struct({
      games: Schema.Number,
      whiteWins: Schema.Number,
      blackWins: Schema.Number,
      draws: Schema.Number,
      byes: Schema.Number,
      absences: Schema.Number,
      averageRating: Schema.Number,
    }),
  ),
  rated: Schema.Boolean,
  verdicts: VerdictsSchema,
  nextRound: Schema.optionalKey(
    Schema.Struct({
      at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of seconds until the next round starts.',
        }),
      ),
    }),
  ),
})

export type SwissTournamentSchema = Schema.Schema.Type<typeof SwissTournamentSchema>

export const SwissUnauthorisedEditSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
})

export type SwissUnauthorisedEditSchema = Schema.Schema.Type<typeof SwissUnauthorisedEditSchema>

export const StudyPgnSchema = Schema.String

export type StudyPgnSchema = Schema.Schema.Type<typeof StudyPgnSchema>

export const StudyUserSelectionSchema = Schema.Literals([
  'nobody',
  'owner',
  'contributor',
  'member',
  'everyone',
])

export type StudyUserSelectionSchema = Schema.Schema.Type<typeof StudyUserSelectionSchema>

export const StudyImportPgnChaptersSchema = Schema.Struct({
  chapters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter ID' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter name' })),
        players: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The player name' }),
              ),
              rating: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'The player rating' }),
              ),
            }),
          ).check(Schema.isBetweenLength(2, 2)),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter status' })),
      }),
    ),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An error message, if some of the games could not be imported.',
    }),
  ),
})

export type StudyImportPgnChaptersSchema = Schema.Schema.Type<typeof StudyImportPgnChaptersSchema>

export const StudyMetadataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The study ID' }),
  name: Schema.String.annotate({ description: 'The study name' }),
  createdAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The study creation date' }),
  updatedAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The study last update date' }),
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of topics for the study' }),
  ),
})

export type StudyMetadataSchema = Schema.Schema.Type<typeof StudyMetadataSchema>

export const FideTimeControlSchema = Schema.Literals(['standard', 'rapid', 'blitz']).annotate({
  description: 'FIDE rating category\n',
})

export type FideTimeControlSchema = Schema.Schema.Type<typeof FideTimeControlSchema>

export const BroadcastTourInfoSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n',
    }),
  ),
  tc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n',
    }),
  ),
  fideTC: Schema.optionalKey(FideTimeControlSchema),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'Tournament location' }),
  ),
  players: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'Mentioning up to 4 of the best players participating.\n' }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Official website. External website URL',
    }),
  ),
  standings: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
    }),
  ),
  regulations: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'External URL to the official tournament regulations.\n',
    }),
  ),
}).annotate({ description: 'Additional display information about the tournament' })

export type BroadcastTourInfoSchema = Schema.Schema.Type<typeof BroadcastTourInfoSchema>

export const BroadcastTourSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  slug: Schema.String,
  createdAt: Schema.Number.check(Schema.isInt()),
  dates: Schema.optionalKey(
    Schema.Array(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(2))
      .annotate({
        description: 'Start and end dates of the tournament, as Unix timestamps in milliseconds',
      }),
  ),
  info: Schema.optionalKey(BroadcastTourInfoSchema),
  tier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to designate featured tournaments on Lichess',
    }),
  ),
  image: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
    }),
  ),
  teamTable: Schema.optionalKey(Schema.Boolean),
  showTeamScores: Schema.optionalKey(Schema.Boolean),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  communityOwner: Schema.optionalKey(LightUserSchema),
})

export type BroadcastTourSchema = Schema.Schema.Type<typeof BroadcastTourSchema>

export const BroadcastCustomPointsSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(10),
)

export type BroadcastCustomPointsSchema = Schema.Schema.Type<typeof BroadcastCustomPointsSchema>

export const BroadcastCustomPointsPerColorSchema = Schema.Struct({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export type BroadcastCustomPointsPerColorSchema = Schema.Schema.Type<
  typeof BroadcastCustomPointsPerColorSchema
>

export const BroadcastCustomScoringSchema = Schema.Struct({
  white: BroadcastCustomPointsPerColorSchema,
  black: BroadcastCustomPointsPerColorSchema,
}).annotate({ description: 'Scoring overrides for wins or draws.' })

export type BroadcastCustomScoringSchema = Schema.Schema.Type<typeof BroadcastCustomScoringSchema>

export const BroadcastRoundInfoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  slug: Schema.String,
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ongoing: Schema.optionalKey(Schema.Boolean),
  startsAt: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  startsAfterPrevious: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The start date/time is unknown and the round will start automatically when the previous round completes',
    }),
  ),
  finishedAt: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  finished: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use finishedAt instead', jsonSchemaDeprecated: true }),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  rated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the round is used for rating calculations' }),
  ),
  customScoring: Schema.optionalKey(BroadcastCustomScoringSchema),
})

export type BroadcastRoundInfoSchema = Schema.Schema.Type<typeof BroadcastRoundInfoSchema>

export const BroadcastPhotosSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    small: Schema.String.annotate({
      description: 'URL of a small (100x100) thumbnail of the photo',
    }),
    medium: Schema.String.annotate({
      description: 'URL of a medium (500x500) version of the photo',
    }),
    credit: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If set, then you should make it appear next to the photo',
      }),
    ),
  }),
).annotate({ description: 'Photos of players, when available. The object keys are FIDE IDs' })

export type BroadcastPhotosSchema = Schema.Schema.Type<typeof BroadcastPhotosSchema>

export const BroadcastWithRoundsSchema = Schema.Struct({
  tour: BroadcastTourSchema,
  group: Schema.optionalKey(Schema.String),
  rounds: Schema.Array(BroadcastRoundInfoSchema),
  defaultRoundId: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(BroadcastPhotosSchema),
})

export type BroadcastWithRoundsSchema = Schema.Schema.Type<typeof BroadcastWithRoundsSchema>

export const BroadcastWithLastRoundSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.String),
  tour: Schema.optionalKey(BroadcastTourSchema),
  round: Schema.optionalKey(BroadcastRoundInfoSchema),
})

export type BroadcastWithLastRoundSchema = Schema.Schema.Type<typeof BroadcastWithLastRoundSchema>

export const BroadcastTopSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Array(BroadcastWithLastRoundSchema)),
  upcoming: Schema.optionalKey(
    Schema.Array(BroadcastWithLastRoundSchema)
      .check(Schema.isBetweenLength(0, 0))
      .annotate({ jsonSchemaDeprecated: true }),
  ),
  past: Schema.optionalKey(
    Schema.Struct({
      currentPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      maxPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      currentPageResults: Schema.optionalKey(Schema.Array(BroadcastWithLastRoundSchema)),
      previousPage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      nextPage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
})

export type BroadcastTopSchema = Schema.Schema.Type<typeof BroadcastTopSchema>

export const BroadcastByUserSchema = Schema.Struct({ tour: BroadcastTourSchema })

export type BroadcastByUserSchema = Schema.Schema.Type<typeof BroadcastByUserSchema>

export const BroadcastTiebreakExtendedCodeSchema = Schema.Literals([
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
]).annotate({ description: 'Extended tiebreak code' })

export type BroadcastTiebreakExtendedCodeSchema = Schema.Schema.Type<
  typeof BroadcastTiebreakExtendedCodeSchema
>

export const BroadcastFormSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n' }),
  info: Schema.optionalKey(BroadcastTourInfoSchema),
  markdown: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description: 'Optional long description of the broadcast. Markdown is supported.\n',
    }),
  ),
  showScores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show players scores based on game results\n',
  }),
  showRatingDiffs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Show player's rating diffs\n",
  }),
  teamTable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
  }),
  visibility: Schema.Literals(['public', 'unlisted', 'private'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('public')))
    .annotate({
      description:
        'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
    }),
  players: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
    }),
  ),
  teams: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals([3, 4, 5]).annotate({
      description:
        'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
    }),
  ),
  tiebreaks: Schema.optionalKey(
    Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
  ),
  grouping: Schema.optionalKey(
    Schema.Struct({
      info: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the group',
              jsonSchemaExamples: ['Chess Olympiad | Open'],
            }),
          ),
          tours: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A linebreak separated list of tournament IDs to group together.\n',
              jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
            }),
          ),
        }),
      ),
      scoreGroups: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
            jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
          }),
      ),
    }).annotate({ description: 'Group this broadcast along with others\n' }),
  ),
})

export type BroadcastFormSchema = Schema.Schema.Type<typeof BroadcastFormSchema>

export const BroadcastGroupTourSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  active: Schema.Boolean,
  live: Schema.Boolean,
})

export type BroadcastGroupTourSchema = Schema.Schema.Type<typeof BroadcastGroupTourSchema>

export const BroadcastGroupSchema = Schema.Struct({
  id: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  tours: Schema.Array(BroadcastGroupTourSchema),
})

export type BroadcastGroupSchema = Schema.Schema.Type<typeof BroadcastGroupSchema>

export const BroadcastWithRoundsAndFullGroupSchema = Schema.Struct({
  tour: BroadcastTourSchema,
  group: Schema.optionalKey(BroadcastGroupSchema),
  rounds: Schema.Array(BroadcastRoundInfoSchema),
  defaultRoundId: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(BroadcastPhotosSchema),
})

export type BroadcastWithRoundsAndFullGroupSchema = Schema.Schema.Type<
  typeof BroadcastWithRoundsAndFullGroupSchema
>

export const BroadcastPlayerWithFedSchema = Schema.Struct({
  name: Schema.String,
  title: Schema.optionalKey(TitleSchema),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fideId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  fed: Schema.optionalKey(Schema.String),
})

export type BroadcastPlayerWithFedSchema = Schema.Schema.Type<typeof BroadcastPlayerWithFedSchema>

export const StatByFideTCSchema = Schema.Struct({
  standard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rapid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blitz: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type StatByFideTCSchema = Schema.Schema.Type<typeof StatByFideTCSchema>

export const BroadcastPlayerPerformanceSchema = Schema.Record(
  Schema.String,
  Schema.Struct({ rating: Schema.Number.check(Schema.isInt()), isUncertain: Schema.Boolean }),
)

export type BroadcastPlayerPerformanceSchema = Schema.Schema.Type<
  typeof BroadcastPlayerPerformanceSchema
>

export const BroadcastPlayerTiebreakSchema = Schema.Struct({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: Schema.String,
  points: Schema.Number,
})

export type BroadcastPlayerTiebreakSchema = Schema.Schema.Type<typeof BroadcastPlayerTiebreakSchema>

export const BroadcastPlayerEntrySchema = (() => {
  const M0 = BroadcastPlayerWithFedSchema
  const M1 = Schema.Struct({
    score: Schema.optionalKey(Schema.Number),
    played: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ratingDiffs: Schema.optionalKey(
      StatByFideTCSchema.annotate({ description: 'Rating differences by FIDE time control.\n' }),
    ),
    ratingsMap: Schema.optionalKey(
      StatByFideTCSchema.annotate({
        description: "Player's ratings at the time of the tournament.\n",
      }),
    ),
    performances: Schema.optionalKey(
      BroadcastPlayerPerformanceSchema.annotate({
        description: 'Performance ratings by FIDE time control.\n',
      }),
    ),
    tiebreaks: Schema.optionalKey(
      Schema.Array(BroadcastPlayerTiebreakSchema).check(Schema.isMaxLength(5)),
    ),
    rank: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BroadcastPlayerEntrySchema = Schema.Schema.Type<typeof BroadcastPlayerEntrySchema>

export const BroadcastPointStrSchema = Schema.Literals(['1', '1/2', '0'])

export type BroadcastPointStrSchema = Schema.Schema.Type<typeof BroadcastPointStrSchema>

export const BroadcastGameEntrySchema = Schema.Struct({
  round: Schema.String.annotate({ description: 'ID of the round' }),
  id: Schema.String.annotate({ description: 'The game ID. Analogous to chapterId.' }),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  points: Schema.optionalKey(BroadcastPointStrSchema),
  customPoints: Schema.optionalKey(BroadcastCustomPointsSchema),
  ratingDiff: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The change in rating for the player as a result of this game',
    }),
  ),
  fideTC: FideTimeControlSchema,
  ongoing: Schema.optionalKey(Schema.Boolean),
})

export type BroadcastGameEntrySchema = Schema.Schema.Type<typeof BroadcastGameEntrySchema>

export const BroadcastPlayerEntryWithFideAndGamesSchema = (() => {
  const M0 = BroadcastPlayerEntrySchema
  const M1 = Schema.Struct({
    fide: Schema.optionalKey(
      Schema.Struct({
        year: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of birth' }),
        ),
        ratings: Schema.optionalKey(
          StatByFideTCSchema.annotate({
            description: "Player's current ratings from the latest FIDE rating list.",
          }),
        ),
      }),
    ),
    games: Schema.optionalKey(
      Schema.Array(BroadcastGameEntrySchema).annotate({
        description: 'List of games played by the player in the broadcast tournament',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BroadcastPlayerEntryWithFideAndGamesSchema = Schema.Schema.Type<
  typeof BroadcastPlayerEntryWithFideAndGamesSchema
>

export const BroadcastTeamPOVMatchEntrySchema = Schema.Struct({
  roundId: Schema.String,
  opponent: Schema.String.annotate({ description: 'The name of the opposing team' }),
  mp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Match points scored in this match' }),
  ),
  gp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Game points scored in this match' }),
  ),
  points: Schema.optionalKey(BroadcastPointStrSchema),
})

export type BroadcastTeamPOVMatchEntrySchema = Schema.Schema.Type<
  typeof BroadcastTeamPOVMatchEntrySchema
>

export const BroadcastTeamLeaderboardEntrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the team' }),
  mp: Schema.Number.annotate({ description: 'Total match points scored' }),
  gp: Schema.Number.annotate({ description: 'Total game points scored' }),
  averageRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The average rating of the team's players",
    }),
  ),
  matches: Schema.Array(BroadcastTeamPOVMatchEntrySchema),
  players: Schema.Array(BroadcastPlayerEntrySchema).annotate({
    description: 'Players who have played for the team and their overall score',
  }),
})

export type BroadcastTeamLeaderboardEntrySchema = Schema.Schema.Type<
  typeof BroadcastTeamLeaderboardEntrySchema
>

export const BroadcastRoundFormNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 80, {
    expected: 'a string of at most 80 characters',
  }),
).annotate({ description: 'Name of the broadcast round.\nExample: `Round 1`\n' })

export type BroadcastRoundFormNameSchema = Schema.Schema.Type<typeof BroadcastRoundFormNameSchema>

export const BroadcastRoundFormSchema = Schema.Union([
  Schema.Struct({ name: BroadcastRoundFormNameSchema }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
    }),
    onlyRound: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(999),
      ).annotate({
        description:
          'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
    slices: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUrls: Schema.String.annotate({
      description:
        'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
    }),
    onlyRound: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(999),
      ).annotate({
        description:
          'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
    slices: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncIds: Schema.String.annotate({
      description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
    }),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUsers: Schema.String.annotate({
      description: 'Up to 100 Lichess usernames, separated by spaces\n',
    }),
  }),
]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
          .annotate({ description: 'Where the games come from.\n' }),
        startsAt: Schema.optionalKey(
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
              Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
            )
            .annotate({
              description:
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            }),
        ),
        startsAfterPrevious: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'The start date is unknown, and the round will start automatically when the previous round completes.\n',
        }),
        delay: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description:
              "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
          }),
        ),
        status: Schema.Literals(['new', 'started', 'finished'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('new')))
          .annotate({
            description:
              'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          }),
        rated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: "Whether the round is used when calculating players' rating changes.",
        }),
        customScoring: Schema.optionalKey(BroadcastCustomScoringSchema),
        teamCustomScoring: Schema.optionalKey(
          BroadcastCustomPointsPerColorSchema.annotate({
            description: 'Scoring overrides for a team match win or draw.\n',
          }),
        ),
        period: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(60),
          ).annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
        ),
      }),
    )(input),
  ),
)

export type BroadcastRoundFormSchema = Schema.Schema.Type<typeof BroadcastRoundFormSchema>

export const BroadcastRoundStudyInfoSchema = Schema.Struct({
  writeable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the currently authenticated user has permission to update the study',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({
      chat: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether chat is enabled for the currently authenticated user',
        }),
      ),
      computer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether engine analysis is enabled for the currently authenticated user',
        }),
      ),
      explorer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
        }),
      ),
    }),
  ),
})

export type BroadcastRoundStudyInfoSchema = Schema.Schema.Type<typeof BroadcastRoundStudyInfoSchema>

export const BroadcastRoundNewSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastRoundNewSchema = Schema.Schema.Type<typeof BroadcastRoundNewSchema>

export const BroadcastRoundGameSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  fen: Schema.optionalKey(Schema.String),
  players: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(TitleSchema),
        rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        fideId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        fed: Schema.optionalKey(Schema.String),
        clock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  lastMove: Schema.optionalKey(Schema.String),
  check: Schema.optionalKey(Schema.Literals(['+', '#'])),
  thinkTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(
    Schema.Literals(['*', '1-0', '0-1', '½-½']).annotate({ description: 'The result of the game' }),
  ),
})

export type BroadcastRoundGameSchema = Schema.Schema.Type<typeof BroadcastRoundGameSchema>

export const BroadcastRoundSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: Schema.Array(BroadcastRoundGameSchema),
  group: Schema.optionalKey(BroadcastGroupSchema),
  isSubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the user making the request is subscribed to the broadcast',
    }),
  ),
  photos: BroadcastPhotosSchema,
})

export type BroadcastRoundSchema = Schema.Schema.Type<typeof BroadcastRoundSchema>

export const BroadcastPgnPushTagsSchema = Schema.Record(Schema.String, Schema.String)

export type BroadcastPgnPushTagsSchema = Schema.Schema.Type<typeof BroadcastPgnPushTagsSchema>

export const BroadcastPgnPushSchema = Schema.Struct({
  games: Schema.Array(
    Schema.Struct({
      tags: BroadcastPgnPushTagsSchema,
      moves: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      error: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type BroadcastPgnPushSchema = Schema.Schema.Type<typeof BroadcastPgnPushSchema>

export const BroadcastPgnSchema = Schema.String

export type BroadcastPgnSchema = Schema.Schema.Type<typeof BroadcastPgnSchema>

export const BroadcastMyRoundSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastMyRoundSchema = Schema.Schema.Type<typeof BroadcastMyRoundSchema>

export const FIDEPlayerPhotoSchema = Schema.Struct({
  small: Schema.String.annotate({ description: 'URL of a small (100x100) thumbnail of the photo' }),
  medium: Schema.String.annotate({ description: 'URL of a medium (500x500) version of the photo' }),
  credit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, then you should make it appear next to the photo',
    }),
  ),
})

export type FIDEPlayerPhotoSchema = Schema.Schema.Type<typeof FIDEPlayerPhotoSchema>

export const FIDEPlayerSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  title: Schema.optionalKey(TitleSchema),
  federation: Schema.String,
  year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  inactive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  standard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rapid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blitz: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gender: Schema.optionalKey(
    Schema.Literals(['M', 'F']).annotate({ description: 'FIDE uses mandatory binary gender.' }),
  ),
  photo: Schema.optionalKey(FIDEPlayerPhotoSchema),
})

export type FIDEPlayerSchema = Schema.Schema.Type<typeof FIDEPlayerSchema>

export const FIDEPlayerRatingsSchema = Schema.Struct({
  standard: Schema.Array(Schema.Number),
  rapid: Schema.Array(Schema.Number),
  blitz: Schema.Array(Schema.Number),
}).annotate({
  description:
    "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
})

export type FIDEPlayerRatingsSchema = Schema.Schema.Type<typeof FIDEPlayerRatingsSchema>

export const SimulSchema = Schema.Struct({
  id: Schema.String,
  host: (() => {
    const M0 = LightUserSchema
    const M1 = Schema.Struct({
      rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      provisional: Schema.optionalKey(Schema.Boolean),
      gameId: Schema.optionalKey(Schema.String),
      online: Schema.optionalKey(Schema.Boolean),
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.String,
  fullName: Schema.String,
  variants: Schema.Array(
    Schema.Struct({
      key: Schema.optionalKey(VariantKeySchema),
      icon: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  isCreated: Schema.Boolean,
  isFinished: Schema.Boolean,
  isRunning: Schema.Boolean,
  text: Schema.optionalKey(Schema.String),
  estimatedStartAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  startedAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  finishedAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nbApplicants: Schema.Number.check(Schema.isInt()),
  nbPairings: Schema.Number.check(Schema.isInt()),
})

export type SimulSchema = Schema.Schema.Type<typeof SimulSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  flair: Schema.optionalKey(FlairSchema),
  leader: Schema.optionalKey(LightUserSchema),
  leaders: Schema.optionalKey(Schema.Array(LightUserSchema)),
  nbMembers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  open: Schema.optionalKey(Schema.Boolean),
  joined: Schema.optionalKey(Schema.Boolean),
  requested: Schema.optionalKey(Schema.Boolean),
})

export type TeamSchema = Schema.Schema.Type<typeof TeamSchema>

export const TeamPaginatorJsonSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt()),
  maxPerPage: Schema.Number.check(Schema.isInt()),
  currentPageResults: Schema.Array(TeamSchema),
  previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nbResults: Schema.Number.check(Schema.isInt()),
  nbPages: Schema.Number.check(Schema.isInt()),
})

export type TeamPaginatorJsonSchema = Schema.Schema.Type<typeof TeamPaginatorJsonSchema>

export const ArenaStatusNameSchema = Schema.Literals(['created', 'started', 'finished']).annotate({
  description: 'The current state of the arena tournament',
})

export type ArenaStatusNameSchema = Schema.Schema.Type<typeof ArenaStatusNameSchema>

export const TeamRequestSchema = Schema.Struct({
  teamId: Schema.String,
  userId: Schema.String,
  date: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
})

export type TeamRequestSchema = Schema.Schema.Type<typeof TeamRequestSchema>

export const TeamRequestWithUserSchema = Schema.Struct({
  request: TeamRequestSchema,
  user: UserSchema,
})

export type TeamRequestWithUserSchema = Schema.Schema.Type<typeof TeamRequestWithUserSchema>

export const LightTeamSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  flair: Schema.optionalKey(FlairSchema),
})

export type LightTeamSchema = Schema.Schema.Type<typeof LightTeamSchema>

export const TeamUpdateSchema = Schema.Struct({
  msg: Schema.Struct({
    id: Schema.String,
    date: Schema.Number.check(Schema.isInt()),
    sender: LightUserSchema,
    team: Schema.optionalKey(LightTeamSchema),
    text: Schema.String,
  }),
  seen: Schema.Boolean,
})

export type TeamUpdateSchema = Schema.Schema.Type<typeof TeamUpdateSchema>

export const TeamUpdatesPagerSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt()),
  maxPerPage: Schema.Number.check(Schema.isInt()),
  currentPageResults: Schema.Array(TeamUpdateSchema),
  previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nbResults: Schema.Number.check(Schema.isInt()),
  nbPages: Schema.Number.check(Schema.isInt()),
})

export type TeamUpdatesPagerSchema = Schema.Schema.Type<typeof TeamUpdatesPagerSchema>

export const TeamUpdatesByTeamSchema = Schema.Array(
  Schema.Struct({
    team: LightTeamSchema,
    last: Schema.Number,
    unread: Schema.Number.check(Schema.isInt()),
  }),
)

export type TeamUpdatesByTeamSchema = Schema.Schema.Type<typeof TeamUpdatesByTeamSchema>

export const TeamUpdatesSchema = Schema.Struct({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesSchema = Schema.Schema.Type<typeof TeamUpdatesSchema>

export const TeamUpdatesOfTeamSchema = Schema.Struct({
  team: LightTeamSchema,
  subscribed: Schema.Boolean,
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesOfTeamSchema = Schema.Schema.Type<typeof TeamUpdatesOfTeamSchema>

export const CrosstableSchema = Schema.Struct({
  users: Schema.Record(Schema.String, Schema.Number),
  nbGames: Schema.Number.check(Schema.isInt()),
})

export type CrosstableSchema = Schema.Schema.Type<typeof CrosstableSchema>

export const LightUserOnlineSchema = (() => {
  const M0 = LightUserSchema
  const M1 = Schema.Struct({ online: Schema.optionalKey(Schema.Boolean) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type LightUserOnlineSchema = Schema.Schema.Type<typeof LightUserOnlineSchema>

export const UserNoteSchema = Schema.Struct({
  from: Schema.optionalKey(LightUserSchema),
  to: Schema.optionalKey(LightUserSchema),
  text: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type UserNoteSchema = Schema.Schema.Type<typeof UserNoteSchema>

export const GameEventOpponentSchema = Schema.Union([
  Schema.Struct({
    id: Schema.String,
    username: Schema.String,
    rating: Schema.Number.check(Schema.isInt()),
    ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  Schema.Struct({
    id: Schema.Null,
    username: Schema.String,
    ai: Schema.Number.check(Schema.isInt()).annotate({
      description: 'AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.',
    }),
  }),
])

export type GameEventOpponentSchema = Schema.Schema.Type<typeof GameEventOpponentSchema>

export const GameCompatSchema = Schema.Struct({
  bot: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Compatible with Bot API' })),
  board: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Compatible with Board API' })),
})

export type GameCompatSchema = Schema.Schema.Type<typeof GameCompatSchema>

export const GameEventInfoSchema = Schema.Struct({
  fullId: Schema.String,
  gameId: Schema.String,
  fen: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(GameColorSchema),
  lastMove: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(GameSourceSchema),
  status: Schema.optionalKey(GameStatusSchema),
  variant: Schema.optionalKey(VariantSchema),
  speed: Schema.optionalKey(SpeedSchema),
  perf: Schema.optionalKey(Schema.String),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rated: Schema.optionalKey(Schema.Boolean),
  hasMoved: Schema.optionalKey(Schema.Boolean),
  opponent: Schema.optionalKey(GameEventOpponentSchema),
  isMyTurn: Schema.optionalKey(Schema.Boolean),
  secondsLeft: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  winner: Schema.optionalKey(GameColorSchema),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  compat: Schema.optionalKey(GameCompatSchema),
  id: Schema.optionalKey(Schema.String),
  tournamentId: Schema.optionalKey(Schema.String),
})

export type GameEventInfoSchema = Schema.Schema.Type<typeof GameEventInfoSchema>

export const GameStartEventSchema = Schema.Struct({
  type: Schema.Literal('gameStart'),
  game: GameEventInfoSchema,
})

export type GameStartEventSchema = Schema.Schema.Type<typeof GameStartEventSchema>

export const GameFinishEventSchema = Schema.Struct({
  type: Schema.Literal('gameFinish'),
  game: GameEventInfoSchema,
})

export type GameFinishEventSchema = Schema.Schema.Type<typeof GameFinishEventSchema>

export const ChallengeStatusSchema = Schema.Literals([
  'created',
  'offline',
  'canceled',
  'declined',
  'accepted',
])

export type ChallengeStatusSchema = Schema.Schema.Type<typeof ChallengeStatusSchema>

export const ChallengeUserSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(TitleSchema),
  flair: Schema.optionalKey(FlairSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  provisional: Schema.optionalKey(Schema.Boolean),
  online: Schema.optionalKey(Schema.Boolean),
  lag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ChallengeUserSchema = Schema.Schema.Type<typeof ChallengeUserSchema>

export const TimeControlSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('clock'),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      show: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'limit', 'increment', 'show'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('correspondence'),
      daysPerTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'daysPerTurn'].includes(key)),
    ),
  ),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('unlimited') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
])

export type TimeControlSchema = Schema.Schema.Type<typeof TimeControlSchema>

export const ChallengeColorSchema = Schema.Literals(['white', 'black', 'random'])

export type ChallengeColorSchema = Schema.Schema.Type<typeof ChallengeColorSchema>

export const ChallengeJsonSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: Schema.Union([ChallengeUserSchema, Schema.Null]),
  variant: VariantSchema,
  rated: Schema.Boolean,
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: Schema.optionalKey(GameColorSchema),
  perf: Schema.Struct({ icon: Schema.String, name: Schema.String }),
  direction: Schema.optionalKey(Schema.Literals(['in', 'out'])),
  initialFen: Schema.optionalKey(Schema.String),
  rematchOf: Schema.optionalKey(Schema.String),
})

export type ChallengeJsonSchema = Schema.Schema.Type<typeof ChallengeJsonSchema>

export const ChallengeEventSchema = Schema.Struct({
  type: Schema.Literal('challenge'),
  challenge: ChallengeJsonSchema,
  compat: Schema.optionalKey(GameCompatSchema),
})

export type ChallengeEventSchema = Schema.Schema.Type<typeof ChallengeEventSchema>

export const ChallengeCanceledEventSchema = Schema.Struct({
  type: Schema.Literal('challengeCanceled'),
  challenge: ChallengeJsonSchema,
})

export type ChallengeCanceledEventSchema = Schema.Schema.Type<typeof ChallengeCanceledEventSchema>

export const ChallengeDeclinedJsonSchema = (() => {
  const M0 = ChallengeJsonSchema
  const M1 = Schema.Struct({
    declineReason: Schema.String.annotate({
      description: 'Human readable, possibly translated reason why the challenge was declined.',
    }),
    declineReasonKey: Schema.Literals([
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
    ]).annotate({
      description: 'Untranslated, computer-matchable reason why the challenge was declined.',
    }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ChallengeDeclinedJsonSchema = Schema.Schema.Type<typeof ChallengeDeclinedJsonSchema>

export const ChallengeDeclinedEventSchema = Schema.Struct({
  type: Schema.Literal('challengeDeclined'),
  challenge: ChallengeDeclinedJsonSchema,
})

export type ChallengeDeclinedEventSchema = Schema.Schema.Type<typeof ChallengeDeclinedEventSchema>

export const GameEventPlayerSchema = Schema.Struct({
  aiLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.String,
  name: Schema.String,
  title: Schema.optionalKey(Schema.Union([TitleSchema, Schema.Null])),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  provisional: Schema.optionalKey(Schema.Boolean),
})

export type GameEventPlayerSchema = Schema.Schema.Type<typeof GameEventPlayerSchema>

export const GameStateEventSchema = Schema.Struct({
  type: Schema.Literal('gameState'),
  moves: Schema.String.annotate({
    description:
      'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
  }),
  wtime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of milliseconds White has left on the clock',
  }),
  btime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of milliseconds Black has left on the clock',
  }),
  winc: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of White Fisher increment.',
  }),
  binc: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of Black Fisher increment.',
  }),
  status: GameStatusNameSchema,
  winner: Schema.optionalKey(
    GameColorSchema.annotate({ description: 'Color of the winner, if any' }),
  ),
  wdraw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if white is offering draw, else omitted' }),
  ),
  bdraw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if black is offering draw, else omitted' }),
  ),
  wtakeback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if white is proposing takeback, else omitted' }),
  ),
  btakeback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if black is proposing takeback, else omitted' }),
  ),
  expiration: Schema.optionalKey(
    Schema.Struct({
      idleMillis: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Milliseconds since the last move was played, or since the game started',
      }),
      millisToMove: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time each player has to make their first move, before the game is aborted',
      }),
    }).annotate({
      description: "A game may be aborted if a player doesn't make their first move in time",
    }),
  ),
})

export type GameStateEventSchema = Schema.Schema.Type<typeof GameStateEventSchema>

export const GameFullEventSchema = Schema.Struct({
  type: Schema.Literal('gameFull'),
  id: Schema.String,
  variant: VariantSchema,
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.optionalKey(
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
          )
          .annotate({ description: 'Initial time in milliseconds' }),
      ),
      increment: Schema.optionalKey(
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
          )
          .annotate({ description: 'Increment time in milliseconds' }),
      ),
    }),
  ),
  speed: SpeedSchema,
  perf: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Translated perf name (e.g. "Classical" or "Blitz")' }),
    ),
  }),
  rated: Schema.Boolean,
  createdAt: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('startpos'))),
  state: GameStateEventSchema,
  daysPerTurn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'If the game is correspondence' }),
  ),
  tournamentId: Schema.optionalKey(Schema.String),
})

export type GameFullEventSchema = Schema.Schema.Type<typeof GameFullEventSchema>

export const ChatLineEventSchema = Schema.Struct({
  type: Schema.Literal('chatLine'),
  room: Schema.Literals(['player', 'spectator']),
  username: Schema.String,
  text: Schema.String,
})

export type ChatLineEventSchema = Schema.Schema.Type<typeof ChatLineEventSchema>

export const OpponentGoneEventSchema = Schema.Struct({
  type: Schema.Literal('opponentGone'),
  gone: Schema.Boolean,
  claimWinInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OpponentGoneEventSchema = Schema.Schema.Type<typeof OpponentGoneEventSchema>

export const PlayerGameChatSchema = Schema.Array(
  Schema.Struct({ text: Schema.String, user: Schema.String }),
)

export type PlayerGameChatSchema = Schema.Schema.Type<typeof PlayerGameChatSchema>

export const ChallengeOpenJsonSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  status: ChallengeStatusSchema,
  challenger: Schema.Null,
  destUser: Schema.Null,
  variant: VariantSchema,
  rated: Schema.Boolean,
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: Schema.optionalKey(GameColorSchema),
  perf: Schema.Struct({
    icon: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
  }),
  initialFen: Schema.optionalKey(Schema.String),
  urlWhite: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  urlBlack: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  open: Schema.Struct({
    userIds: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isBetweenLength(2, 2))
        .annotate({
          description:
            'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
        }),
    ),
  }),
})

export type ChallengeOpenJsonSchema = Schema.Schema.Type<typeof ChallengeOpenJsonSchema>

export const BulkPairingSchema = Schema.Struct({
  id: Schema.String,
  games: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      black: Schema.optionalKey(Schema.String),
      white: Schema.optionalKey(Schema.String),
    }),
  ),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: Schema.Number.check(Schema.isInt()),
  pairedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  rated: Schema.Boolean,
  startClocksAt: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  scheduledAt: Schema.Number.check(Schema.isInt()),
})

export type BulkPairingSchema = Schema.Schema.Type<typeof BulkPairingSchema>

export const CloudEvalSchema = Schema.Struct({
  depth: Schema.Number.check(Schema.isInt()),
  fen: Schema.String,
  knodes: Schema.Number.check(Schema.isInt()),
  pvs: Schema.Array(
    Schema.Union([
      Schema.Struct({
        cp: Schema.Number.check(Schema.isInt()).annotate({
          description: "Evaluation in centi-pawns, from White's point of view",
        }),
        moves: Schema.String.annotate({
          description:
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
      }),
      Schema.Struct({
        mate: Schema.Number.check(Schema.isInt()).annotate({
          description: "Evaluation in moves to mate, from White's point of view",
        }),
        moves: Schema.String.annotate({
          description:
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
      }),
    ]),
  ),
})

export type CloudEvalSchema = Schema.Schema.Type<typeof CloudEvalSchema>

export const UciVariantSchema = Schema.Literals([
  'chess',
  'crazyhouse',
  'antichess',
  'atomic',
  'horde',
  'kingofthehill',
  'racingkings',
  '3check',
]).pipe(Schema.withDecodingDefault(Effect.succeed('chess')))

export type UciVariantSchema = Schema.Schema.Type<typeof UciVariantSchema>

export const ExternalEngineSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique engine registration ID.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Display name of the engine.' }),
  clientSecret: Schema.String.annotate({
    description:
      'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
  }),
  userId: Schema.String.annotate({ description: 'The user this engine has been registered for.' }),
  maxThreads: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ).annotate({ description: 'Maximum number of available threads.' }),
  maxHash: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1048576),
  ).annotate({ description: 'Maximum available hash table size, in MiB.' }),
  variants: Schema.Array(UciVariantSchema).annotate({
    description: 'List of supported chess variants.',
  }),
  providerData: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
    }),
  ),
})

export type ExternalEngineSchema = Schema.Schema.Type<typeof ExternalEngineSchema>

export const ExternalEngineRegistrationSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Display name of the engine.', jsonSchemaExamples: ['Stockfish 15'] }),
  maxThreads: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ).annotate({ description: 'Maximum number of available threads.', jsonSchemaExamples: [8] }),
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
})

export type ExternalEngineRegistrationSchema = Schema.Schema.Type<
  typeof ExternalEngineRegistrationSchema
>

export const ExternalEngineWorkCommonSchema = Schema.Struct({
  sessionId: Schema.String.annotate({
    description:
      'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
  }),
  threads: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Number of threads to use for analysis.',
  }),
  hash: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Hash table size to use for analysis, in MiB.',
  }),
  multiPv: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'Requested number of principal variations.' }),
  variant: UciVariantSchema,
  initialFen: Schema.String.annotate({ description: 'Initial position of the game.' }),
  moves: Schema.Array(Schema.String).annotate({
    description: 'List of moves played from the initial position, in UCI notation.',
  }),
})

export type ExternalEngineWorkCommonSchema = Schema.Schema.Type<
  typeof ExternalEngineWorkCommonSchema
>

export const ExternalEngineWorkSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({
      movetime: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Amount of time to analyse the position, in milliseconds.',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = Schema.Struct({
      depth: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Analysis target depth',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = Schema.Struct({
      nodes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Number of nodes to analyse in the position',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
])

export type ExternalEngineWorkSchema = Schema.Schema.Type<typeof ExternalEngineWorkSchema>

export const OAuthErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'The cause of the error.' }),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why the request was rejected.' }),
  ),
})

export type OAuthErrorSchema = Schema.Schema.Type<typeof OAuthErrorSchema>

export const OpeningExplorerOpeningSchema = Schema.Struct({
  eco: Schema.String,
  name: Schema.String,
})

export type OpeningExplorerOpeningSchema = Schema.Schema.Type<typeof OpeningExplorerOpeningSchema>

export const OpeningExplorerGamePlayerSchema = Schema.Struct({
  name: Schema.String,
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the player, if any' })),
  rating: Schema.Number.check(Schema.isInt()),
})

export type OpeningExplorerGamePlayerSchema = Schema.Schema.Type<
  typeof OpeningExplorerGamePlayerSchema
>

export const OpeningExplorerMastersGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.NullOr(Schema.String).annotate({ description: 'Month of the game, if known' }),
})

export type OpeningExplorerMastersGameSchema = Schema.Schema.Type<
  typeof OpeningExplorerMastersGameSchema
>

export const OpeningExplorerMastersSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageRating: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerMastersGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  topGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerMastersGameSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type OpeningExplorerMastersSchema = Schema.Schema.Type<typeof OpeningExplorerMastersSchema>

export const OpeningExplorerLichessGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  speed: Schema.optionalKey(SpeedSchema),
  mode: Schema.Literals(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.String,
})

export type OpeningExplorerLichessGameSchema = Schema.Schema.Type<
  typeof OpeningExplorerLichessGameSchema
>

export const OpeningExplorerLichessSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageRating: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerLichessGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  topGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerLichessGameSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  recentGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerLichessGameSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  history: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        month: Schema.String,
        white: Schema.Number.check(Schema.isInt()),
        draws: Schema.Number.check(Schema.isInt()),
        black: Schema.Number.check(Schema.isInt()),
      }),
    ).annotate({ description: 'Only with `history=true`' }),
  ),
})

export type OpeningExplorerLichessSchema = Schema.Schema.Type<typeof OpeningExplorerLichessSchema>

export const OpeningExplorerPlayerGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  speed: SpeedSchema,
  mode: Schema.Literals(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.String,
})

export type OpeningExplorerPlayerGameSchema = Schema.Schema.Type<
  typeof OpeningExplorerPlayerGameSchema
>

export const OpeningExplorerPlayerSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  queuePosition: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Waiting for other players to be indexed first',
  }),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageOpponentRating: Schema.Number.check(Schema.isInt()),
      performance: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerPlayerGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  recentGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerPlayerGameSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type OpeningExplorerPlayerSchema = Schema.Schema.Type<typeof OpeningExplorerPlayerSchema>

export const TablebaseMoveSchema = Schema.Struct({
  uci: Schema.String,
  san: Schema.String,
  category: Schema.Literals([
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
  dtz: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  precise_dtz: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtc: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtm: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtw: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  zeroing: Schema.optionalKey(Schema.Boolean),
  conversion: Schema.optionalKey(Schema.Boolean),
  checkmate: Schema.optionalKey(Schema.Boolean),
  stalemate: Schema.optionalKey(Schema.Boolean),
  variant_win: Schema.optionalKey(Schema.Boolean),
  variant_loss: Schema.optionalKey(Schema.Boolean),
  insufficient_material: Schema.optionalKey(Schema.Boolean),
})

export type TablebaseMoveSchema = Schema.Schema.Type<typeof TablebaseMoveSchema>

export const TablebaseJsonSchema = Schema.Struct({
  category: Schema.Literals([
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
  ]).annotate({
    description:
      '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
  }),
  dtz: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
    }),
  ),
  precise_dtz: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
    }),
  ),
  dtc: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
    }),
  ),
  dtm: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
    }),
  ),
  dtw: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
    }),
  ),
  checkmate: Schema.optionalKey(Schema.Boolean),
  stalemate: Schema.optionalKey(Schema.Boolean),
  variant_win: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only in chess variants' }),
  ),
  variant_loss: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only in chess variants' }),
  ),
  insufficient_material: Schema.optionalKey(Schema.Boolean),
  moves: Schema.Array(TablebaseMoveSchema).annotate({
    description: 'Information about legal moves, best first',
  }),
})

export type TablebaseJsonSchema = Schema.Schema.Type<typeof TablebaseJsonSchema>
