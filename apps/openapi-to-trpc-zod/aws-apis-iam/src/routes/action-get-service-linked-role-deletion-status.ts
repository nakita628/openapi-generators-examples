import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetServiceLinkedRoleDeletionStatusRouter = t.router({
  getActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(
      z.object({
        DeletionTaskId: z.string().min(1).max(1000),
        Action: z.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(
      z.object({
        Action: z.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
