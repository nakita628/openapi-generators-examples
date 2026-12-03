import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelMessageMoveTaskRouter = t.router({
  getActionCancelMessageMoveTask: t.procedure
    .input(
      v.object({
        TaskHandle: v.string(),
        Action: v.literal('CancelMessageMoveTask'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelMessageMoveTask: t.procedure
    .input(
      v.object({ Action: v.literal('CancelMessageMoveTask'), Version: v.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
