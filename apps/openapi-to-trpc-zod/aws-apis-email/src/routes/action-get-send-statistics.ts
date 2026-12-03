import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSendStatisticsRouter = t.router({
  getActionGetSendStatistics: t.procedure
    .input(z.object({ Action: z.literal('GetSendStatistics'), Version: z.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendStatistics: t.procedure
    .input(z.object({ Action: z.literal('GetSendStatistics'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
