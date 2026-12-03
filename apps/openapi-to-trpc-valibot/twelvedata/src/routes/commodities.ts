import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetCommodities200ResponseSchema } from '../components'

const t = initTRPC.create()

export const commoditiesRouter = t.router({
  getCommodities: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        category: v.optional(v.string()),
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
    .output(GetCommodities200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
