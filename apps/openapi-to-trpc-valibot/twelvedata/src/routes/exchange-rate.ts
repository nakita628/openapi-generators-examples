import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeRateRouter = t.router({
  getExchangeRate: t.procedure
    .input(
      v.object({
        symbol: v.string(),
        date: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        dp: v.optional(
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
          5n,
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(GetExchangeRate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
