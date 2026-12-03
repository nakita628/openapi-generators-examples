import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DirectionEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const marketMoversRouter = t.router({
  getMarketMoversMarket: t.procedure
    .input(
      z.object({
        market: MarketEnumSchema,
        direction: DirectionEnumSchema.exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(50n))
          .default(30n)
          .exactOptional(),
        country: z.string().default('USA').exactOptional(),
        price_greater_than: z.string().exactOptional(),
        dp: z.string().default('5').exactOptional(),
      }),
    )
    .output(MarketMoversResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
