import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAcceptReservedNodeExchangeRouter = t.router({
  getActionAcceptReservedNodeExchange: t.procedure
    .input(
      v.object({
        ReservedNodeId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetReservedNodeOfferingId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('AcceptReservedNodeExchange'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptReservedNodeExchange: t.procedure
    .input(
      v.object({
        Action: v.literal('AcceptReservedNodeExchange'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
