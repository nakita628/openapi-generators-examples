import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteMetricStreamRouter = t.router({
  getActionDeleteMetricStream: t.procedure
    .input(
      z.object({
        Name: z.string().min(1).max(255),
        Action: z.literal('DeleteMetricStream'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteMetricStream: t.procedure
    .input(z.object({ Action: z.literal('DeleteMetricStream'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
