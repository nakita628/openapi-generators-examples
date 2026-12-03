import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetSendStatisticsRouter = t.router({
  getActionGetSendStatistics: t.procedure
    .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendStatistics: t.procedure
    .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
