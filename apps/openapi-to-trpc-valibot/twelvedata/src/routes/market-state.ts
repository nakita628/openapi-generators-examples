import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MarketStateResponseItemSchema } from '../components'

const t = initTRPC.create()

export const marketStateRouter = t.router({
  getMarketState: t.procedure
    .input(v.partial(v.object({ exchange: v.string(), code: v.string(), country: v.string() })))
    .output(v.array(MarketStateResponseItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
