import { initTRPC, TRPCError } from '@trpc/server'
import { BatchStopJobRunRequestSchema, BatchStopJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchStopJobRunRouter = t.router({
  postXAmzTargetAWSGlueBatchStopJobRun: t.procedure
    .input(BatchStopJobRunRequestSchema)
    .output(BatchStopJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
