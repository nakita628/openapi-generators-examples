import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
          AllowStale: v.boolean(),
          AuthToken: v.string(),
          Context: v.string(),
          Filter: v.string(),
          Headers: v.record(v.string(), v.string()),
          Namespace: v.string(),
          NextToken: v.string(),
          Params: v.record(v.string(), v.string()),
          PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          Prefix: v.string(),
          Region: v.string(),
          Reverse: v.boolean(),
          WaitIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          WaitTime: v.pipe(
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
      ),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchFuzzy: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
          AllowStale: v.boolean(),
          AuthToken: v.string(),
          Context: v.string(),
          Filter: v.string(),
          Headers: v.record(v.string(), v.string()),
          Namespace: v.string(),
          NextToken: v.string(),
          Params: v.record(v.string(), v.string()),
          PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          Prefix: v.string(),
          Region: v.string(),
          Reverse: v.boolean(),
          Text: v.string(),
          WaitIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          WaitTime: v.pipe(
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
      ),
    )
    .output(FuzzySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
