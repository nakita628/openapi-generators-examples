import { initTRPC, TRPCError } from '@trpc/server'
import { StartTaskExecutionRequestSchema, StartTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceStartTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceStartTaskExecution: t.procedure
    .input(StartTaskExecutionRequestSchema)
    .output(StartTaskExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
