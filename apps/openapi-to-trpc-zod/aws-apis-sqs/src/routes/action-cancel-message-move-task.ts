import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelMessageMoveTaskRouter = t.router({
  getActionCancelMessageMoveTask: t.procedure
    .input(
      z.object({
        TaskHandle: z.string(),
        Action: z.literal('CancelMessageMoveTask'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelMessageMoveTask: t.procedure
    .input(
      z.object({ Action: z.literal('CancelMessageMoveTask'), Version: z.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
