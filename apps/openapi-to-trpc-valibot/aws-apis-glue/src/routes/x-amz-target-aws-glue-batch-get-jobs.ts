import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetJobsRequestSchema, BatchGetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetJobsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetJobs: t.procedure
    .input(BatchGetJobsRequestSchema)
    .output(BatchGetJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
