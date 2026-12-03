import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetCryptocurrencies200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrenciesRouter = t.router({
  getCryptocurrencies: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        exchange: v.optional(v.string()),
        currency_base: v.optional(v.string()),
        currency_quote: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        page: v.optional(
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
          1n,
        ),
        outputsize: v.optional(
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
    .output(GetCryptocurrencies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
