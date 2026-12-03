import { initTRPC, TRPCError } from '@trpc/server'
import { ScheduleKeyDeletionRequestSchema, ScheduleKeyDeletionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceScheduleKeyDeletionRouter = t.router({
  postXAmzTargetTrentServiceScheduleKeyDeletion: t.procedure
    .input(ScheduleKeyDeletionRequestSchema)
    .output(ScheduleKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
