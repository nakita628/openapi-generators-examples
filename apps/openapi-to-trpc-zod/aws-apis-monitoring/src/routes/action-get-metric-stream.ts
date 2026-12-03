import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetMetricStreamRouter = t.router({
  getActionGetMetricStream: t.procedure
    .input(
      z.object({
        Name: z.string().min(1).max(255),
        Action: z.literal('GetMetricStream'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricStream: t.procedure
    .input(z.object({ Action: z.literal('GetMetricStream'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
