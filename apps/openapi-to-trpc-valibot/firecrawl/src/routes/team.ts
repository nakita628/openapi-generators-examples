import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamCreditUsage: t.procedure
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              remainingCredits: v.pipe(
                v.number(),
                v.description('Number of credits remaining for the team'),
                v.metadata({ examples: [1000] }),
              ),
              planCredits: v.pipe(
                v.number(),
                v.description(
                  'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                ),
                v.metadata({ examples: [500000] }),
              ),
              billingPeriodStart: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Start date of the current billing period.'),
                v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
              ),
              billingPeriodEnd: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('End date of the current billing period.'),
                v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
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
    .input(v.object({ byApiKey: v.optional(v.boolean(), false) }))
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          periods: v.array(
            v.partial(
              v.object({
                startDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Start date of the billing period'),
                  v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
                ),
                endDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('End date of the billing period'),
                  v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
                ),
                apiKey: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  ),
                ),
                totalCredits: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of credits used in the billing period'),
                  v.metadata({ examples: [1000] }),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              remainingTokens: v.pipe(
                v.number(),
                v.description('Number of tokens remaining for the team'),
                v.metadata({ examples: [1000] }),
              ),
              planTokens: v.pipe(
                v.number(),
                v.description('Number of tokens in the plan. This does not include coupon tokens.'),
                v.metadata({ examples: [500000] }),
              ),
              billingPeriodStart: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Start date of the current billing period.'),
                v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
              ),
              billingPeriodEnd: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('End date of the current billing period.'),
                v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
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
    .input(v.object({ byApiKey: v.optional(v.boolean(), false) }))
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          periods: v.array(
            v.partial(
              v.object({
                startDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Start date of the billing period'),
                  v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
                ),
                endDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('End date of the billing period'),
                  v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
                ),
                apiKey: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  ),
                ),
                totalTokens: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of tokens used in the billing period'),
                  v.metadata({ examples: [1000] }),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          jobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently in your queue')),
          activeJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently active')),
          waitingJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently waiting')),
          maxConcurrency: v.pipe(
            v.number(),
            v.description('Maximum number of concurrent active jobs based on your plan'),
          ),
          mostRecentSuccess: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Timestamp of the most recent successful job'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamActivity: t.procedure
    .input(
      v.object({
        endpoint: v.optional(
          v.picklist([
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                  ),
                ),
                endpoint: v.pipe(
                  v.picklist([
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
                  v.description('The endpoint used for this job'),
                ),
                api_version: v.pipe(
                  v.string(),
                  v.description('The API version used for this request'),
                  v.metadata({ examples: ['v1'] }),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the job was created'),
                ),
                target: v.pipe(
                  v.nullable(v.string()),
                  v.description('The URL or query that was submitted'),
                ),
              }),
            ),
          ),
          cursor: v.pipe(
            v.nullable(v.string()),
            v.description('Cursor to use for the next page. Null if there are no more results.'),
          ),
          has_more: v.pipe(v.boolean(), v.description('Whether there are more results available')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamThreatProtection: t.procedure
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['off', 'normal']),
                v.description(
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                ),
                v.metadata({ examples: ['normal'] }),
              ),
              riskScoreThreshold: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                ),
                v.metadata({ examples: [75] }),
              ),
              blacklist: v.pipe(
                v.array(v.string()),
                v.description(
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                ),
                v.metadata({ examples: [['*.risky.example']] }),
              ),
              whitelist: v.pipe(
                v.array(v.string()),
                v.description('Exact domains or globs always allowed. Wins over every other rule.'),
                v.metadata({ examples: [['*.trusted.example']] }),
              ),
              blockedTlds: v.pipe(
                v.array(v.string()),
                v.description(
                  'Top-level domains to block outright, lowercase without a leading dot.',
                ),
                v.metadata({ examples: [['zip']] }),
              ),
              failurePolicy: v.pipe(
                v.picklist(['open', 'closed']),
                v.description(
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                ),
                v.metadata({ examples: ['closed'] }),
              ),
              allowRequestOverrides: v.pipe(
                v.boolean(),
                v.description(
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                ),
                v.metadata({ examples: [true] }),
              ),
              configured: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the organization has saved a policy (vs. serving defaults).',
                ),
                v.metadata({ examples: [true] }),
              ),
              updatedAt: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      v.object({
        mode: v.pipe(
          v.picklist(['off', 'normal']),
          v.description(
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          ),
          v.metadata({ examples: ['normal'] }),
        ),
        riskScoreThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            ),
            v.metadata({ examples: [75] }),
          ),
        ),
        blacklist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            ),
            v.metadata({ examples: [['*.risky.example']] }),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Exact domains or globs always allowed. Wins over every other rule.'),
            v.metadata({ examples: [['*.trusted.example']] }),
          ),
        ),
        blockedTlds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Top-level domains to block outright, lowercase without a leading dot.'),
            v.metadata({ examples: [['zip']] }),
          ),
        ),
        failurePolicy: v.optional(
          v.pipe(
            v.picklist(['open', 'closed']),
            v.description(
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            ),
            v.metadata({ examples: ['closed'] }),
          ),
        ),
        allowRequestOverrides: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['off', 'normal']),
                v.description(
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                ),
                v.metadata({ examples: ['normal'] }),
              ),
              riskScoreThreshold: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                ),
                v.metadata({ examples: [75] }),
              ),
              blacklist: v.pipe(
                v.array(v.string()),
                v.description(
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                ),
                v.metadata({ examples: [['*.risky.example']] }),
              ),
              whitelist: v.pipe(
                v.array(v.string()),
                v.description('Exact domains or globs always allowed. Wins over every other rule.'),
                v.metadata({ examples: [['*.trusted.example']] }),
              ),
              blockedTlds: v.pipe(
                v.array(v.string()),
                v.description(
                  'Top-level domains to block outright, lowercase without a leading dot.',
                ),
                v.metadata({ examples: [['zip']] }),
              ),
              failurePolicy: v.pipe(
                v.picklist(['open', 'closed']),
                v.description(
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                ),
                v.metadata({ examples: ['closed'] }),
              ),
              allowRequestOverrides: v.pipe(
                v.boolean(),
                v.description(
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                ),
                v.metadata({ examples: [true] }),
              ),
              configured: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the organization has saved a policy (vs. serving defaults).',
                ),
                v.metadata({ examples: [true] }),
              ),
              updatedAt: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
