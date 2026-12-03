import { os } from '@orpc/server'
import * as v from 'valibot'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

export const postSearch = os
  .route({ method: 'POST', path: '/search', tags: ['Search'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      AllowStale: v.optional(v.boolean()),
      AuthToken: v.optional(v.string()),
      Context: v.optional(v.string()),
      Filter: v.optional(v.string()),
      Headers: v.optional(v.record(v.string(), v.string())),
      Namespace: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Params: v.optional(v.record(v.string(), v.string())),
      PerPage: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Prefix: v.optional(v.string()),
      Region: v.optional(v.string()),
      Reverse: v.optional(v.boolean()),
      WaitIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      WaitTime: v.optional(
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
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchFuzzy = os
  .route({ method: 'POST', path: '/search/fuzzy', tags: ['Search'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      AllowStale: v.optional(v.boolean()),
      AuthToken: v.optional(v.string()),
      Context: v.optional(v.string()),
      Filter: v.optional(v.string()),
      Headers: v.optional(v.record(v.string(), v.string())),
      Namespace: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Params: v.optional(v.record(v.string(), v.string())),
      PerPage: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Prefix: v.optional(v.string()),
      Region: v.optional(v.string()),
      Reverse: v.optional(v.boolean()),
      Text: v.optional(v.string()),
      WaitIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      WaitTime: v.optional(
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
    }),
  )
  .output(FuzzySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
