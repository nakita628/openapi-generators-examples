import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MarketStateResponseItemSchema } from '../components'

const t = initTRPC.create()

export const marketStateRouter = t.router({
  getMarketState: t.procedure
    .input(
      z.object({
        exchange: z.string().exactOptional(),
        code: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(z.array(MarketStateResponseItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
