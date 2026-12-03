import { initTRPC, TRPCError } from '@trpc/server'
import { CancelTaskExecutionRequestSchema, CancelTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCancelTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceCancelTaskExecution: t.procedure
    .input(CancelTaskExecutionRequestSchema)
    .output(CancelTaskExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
