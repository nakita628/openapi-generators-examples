import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetPrice200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const priceRouter = t.router({
  getPrice: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        prepost: v.optional(v.boolean(), false),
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
      }),
    )
    .output(GetPrice200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
