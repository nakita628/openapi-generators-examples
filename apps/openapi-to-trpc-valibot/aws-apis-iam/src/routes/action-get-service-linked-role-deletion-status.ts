import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetServiceLinkedRoleDeletionStatusRouter = t.router({
  getActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(
      v.object({
        DeletionTaskId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
        Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(
      v.object({
        Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
