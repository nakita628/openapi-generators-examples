import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetAnalystRatingsLight200ResponseSchema,
  GetAnalystRatingsUsEquities200ResponseSchema,
  RatingChangeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const analystRatingsRouter = t.router({
  getAnalystRatingsLight: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        rating_change: v.optional(RatingChangeEnumSchema),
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
          30n,
        ),
        country: v.optional(v.string()),
      }),
    )
    .output(GetAnalystRatingsLight200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystRatingsUsEquities: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        rating_change: v.optional(RatingChangeEnumSchema),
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
          30n,
        ),
      }),
    )
    .output(GetAnalystRatingsUsEquities200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
