import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DirectionEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const marketMoversRouter = t.router({
  getMarketMoversMarket: t.procedure
    .input(
      v.object({
        market: MarketEnumSchema,
        direction: v.optional(DirectionEnumSchema),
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
            v.minValue(1n),
            v.maxValue(50n),
          ),
          30n,
        ),
        country: v.optional(v.string(), 'USA'),
        price_greater_than: v.optional(v.string()),
        dp: v.optional(v.string(), '5'),
      }),
    )
    .output(MarketMoversResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
