import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteScheduledActionRouter = t.router({
  getActionDeleteScheduledAction: t.procedure
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647),
        Action: z.literal('DeleteScheduledAction'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteScheduledAction: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
