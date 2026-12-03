import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamCreditUsage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              remainingCredits: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of credits remaining for the team',
                  jsonSchemaExamples: [1000],
                }),
              ),
              planCredits: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                  jsonSchemaExamples: [500000],
                }),
              ),
              billingPeriodStart: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'Start date of the current billing period.',
                  jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                }),
              ),
              billingPeriodEnd: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'End date of the current billing period.',
                  jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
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
  getTeamCreditUsageHistorical: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          periods: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                startDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'Start date of the billing period',
                    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                  }),
                ),
                endDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'End date of the billing period',
                    jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                  }),
                ),
                apiKey: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  }),
                ),
                totalCredits: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of credits used in the billing period',
                    jsonSchemaExamples: [1000],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTokenUsage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              remainingTokens: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of tokens remaining for the team',
                  jsonSchemaExamples: [1000],
                }),
              ),
              planTokens: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of tokens in the plan. This does not include coupon tokens.',
                  jsonSchemaExamples: [500000],
                }),
              ),
              billingPeriodStart: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'Start date of the current billing period.',
                  jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                }),
              ),
              billingPeriodEnd: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'End date of the current billing period.',
                  jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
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
  getTeamTokenUsageHistorical: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          periods: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                startDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'Start date of the billing period',
                    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                  }),
                ),
                endDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'End date of the billing period',
                    jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                  }),
                ),
                apiKey: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  }),
                ),
                totalTokens: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of tokens used in the billing period',
                    jsonSchemaExamples: [1000],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamQueueStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          jobsInQueue: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of jobs currently in your queue' }),
          ),
          activeJobsInQueue: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of jobs currently active' }),
          ),
          waitingJobsInQueue: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of jobs currently waiting' }),
          ),
          maxConcurrency: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Maximum number of concurrent active jobs based on your plan',
            }),
          ),
          mostRecentSuccess: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Timestamp of the most recent successful job' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.optionalKey(
            Schema.Literals([
              'scrape',
              'crawl',
              'batch_scrape',
              'search',
              'extract',
              'llmstxt',
              'deep_research',
              'map',
              'agent',
              'browser',
              'interact',
            ]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                  }),
                ),
                endpoint: Schema.optionalKey(
                  Schema.Literals([
                    'scrape',
                    'crawl',
                    'batch_scrape',
                    'search',
                    'extract',
                    'llmstxt',
                    'deep_research',
                    'map',
                    'agent',
                    'browser',
                    'interact',
                  ]).annotate({ description: 'The endpoint used for this job' }),
                ),
                api_version: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The API version used for this request',
                    jsonSchemaExamples: ['v1'],
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the job was created' }),
                ),
                target: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The URL or query that was submitted',
                  }),
                ),
              }),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Cursor to use for the next page. Null if there are no more results.',
            }),
          ),
          has_more: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether there are more results available' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamThreatProtection: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['off', 'normal']).annotate({
                  description:
                    'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                  jsonSchemaExamples: ['normal'],
                }),
              ),
              riskScoreThreshold: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({
                  description:
                    'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                  jsonSchemaExamples: [75],
                }),
              ),
              blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                  jsonSchemaExamples: [['*.risky.example']],
                }),
              ),
              whitelist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Exact domains or globs always allowed. Wins over every other rule.',
                  jsonSchemaExamples: [['*.trusted.example']],
                }),
              ),
              blockedTlds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Top-level domains to block outright, lowercase without a leading dot.',
                  jsonSchemaExamples: [['zip']],
                }),
              ),
              failurePolicy: Schema.optionalKey(
                Schema.Literals(['open', 'closed']).annotate({
                  description:
                    'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                  jsonSchemaExamples: ['closed'],
                }),
              ),
              allowRequestOverrides: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                  jsonSchemaExamples: [true],
                }),
              ),
              configured: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the organization has saved a policy (vs. serving defaults).',
                  jsonSchemaExamples: [true],
                }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamThreatProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['off', 'normal']).annotate({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            jsonSchemaExamples: ['normal'],
          }),
          riskScoreThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              jsonSchemaExamples: [75],
            }),
          ),
          blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              jsonSchemaExamples: [['*.risky.example']],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              jsonSchemaExamples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              jsonSchemaExamples: [['zip']],
            }),
          ),
          failurePolicy: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              jsonSchemaExamples: ['closed'],
            }),
          ),
          allowRequestOverrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['off', 'normal']).annotate({
                  description:
                    'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                  jsonSchemaExamples: ['normal'],
                }),
              ),
              riskScoreThreshold: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({
                  description:
                    'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                  jsonSchemaExamples: [75],
                }),
              ),
              blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                  jsonSchemaExamples: [['*.risky.example']],
                }),
              ),
              whitelist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Exact domains or globs always allowed. Wins over every other rule.',
                  jsonSchemaExamples: [['*.trusted.example']],
                }),
              ),
              blockedTlds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Top-level domains to block outright, lowercase without a leading dot.',
                  jsonSchemaExamples: [['zip']],
                }),
              ),
              failurePolicy: Schema.optionalKey(
                Schema.Literals(['open', 'closed']).annotate({
                  description:
                    'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                  jsonSchemaExamples: ['closed'],
                }),
              ),
              allowRequestOverrides: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                  jsonSchemaExamples: [true],
                }),
              ),
              configured: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the organization has saved a policy (vs. serving defaults).',
                  jsonSchemaExamples: [true],
                }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
