import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAcceptReservedNodeExchangeRouter = t.router({
  getActionAcceptReservedNodeExchange: t.procedure
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647),
        TargetReservedNodeOfferingId: z.string().max(2147483647),
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptReservedNodeExchange: t.procedure
    .input(
      z.object({
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
