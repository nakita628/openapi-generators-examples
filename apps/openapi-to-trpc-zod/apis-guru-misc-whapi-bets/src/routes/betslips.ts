import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BetSlipResponseSchema, LegSchema } from '../components'

const t = initTRPC.create()

export const betslipsRouter = t.router({
  postBetslips: t.procedure
    .input(
      z.object({ expanded: z.string().exactOptional(), legs: z.array(LegSchema).exactOptional() }),
    )
    .output(BetSlipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
