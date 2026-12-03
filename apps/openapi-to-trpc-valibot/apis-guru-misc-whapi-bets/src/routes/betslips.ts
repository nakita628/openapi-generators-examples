import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BetSlipResponseSchema, LegSchema } from '../components'

const t = initTRPC.create()

export const betslipsRouter = t.router({
  postBetslips: t.procedure
    .input(v.partial(v.object({ expanded: v.string(), legs: v.array(LegSchema) })))
    .output(BetSlipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
