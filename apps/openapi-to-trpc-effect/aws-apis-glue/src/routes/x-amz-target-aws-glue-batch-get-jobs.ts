import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetJobsRequestSchema, BatchGetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetJobsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetJobs: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
