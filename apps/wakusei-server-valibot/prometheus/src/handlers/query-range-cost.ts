import { os } from '@orpc/server'
import * as v from 'valibot'
import { QueryCostOutputBodySchema } from '../components'

export const getQueryRangeCost = os
  .route({
    method: 'GET',
    path: '/query_range_cost',
    tags: ['query'],
    summary: 'Estimate the cost of a range query',
    description:
      'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
    successDescription: 'Range query cost estimated successfully.',
  })
  .input(
    v.object({
      start: v.pipe(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('RFC3339 timestamp.'),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Unix timestamp in seconds.'),
          ),
        ]),
        v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      ),
      end: v.pipe(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('RFC3339 timestamp.'),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Unix timestamp in seconds.'),
          ),
        ]),
        v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      ),
      step: v.pipe(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.description(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fractional number of seconds.'),
          ),
        ]),
        v.description('Duration in human-readable or numeric format.'),
      ),
      query: v.string(),
      timeout: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ),
              v.description(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Fractional number of seconds.'),
            ),
          ]),
          v.description('Duration in human-readable or numeric format.'),
        ),
      ),
      lookback_delta: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ),
              v.description(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Fractional number of seconds.'),
            ),
          ]),
          v.description('Duration in human-readable or numeric format.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      stats: v.optional(v.string()),
      cost: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_series: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      max_samples_read: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      max_query_duration: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ),
              v.description(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Fractional number of seconds.'),
            ),
          ]),
          v.description('Duration in human-readable or numeric format.'),
        ),
      ),
    }),
  )
  .output(QueryCostOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryRangeCost = os
  .route({
    method: 'POST',
    path: '/query_range_cost',
    tags: ['query'],
    summary: 'Estimate the cost of a range query',
    description:
      'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
    successDescription: 'Range query cost estimated successfully.',
  })
  .output(QueryCostOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
