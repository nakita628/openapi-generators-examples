import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchStopJobRunRequestSchema, BatchStopJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchStopJobRunRouter = t.router({
  postXAmzTargetAWSGlueBatchStopJobRun: t.procedure
    .input(Schema.toStandardSchemaV1(BatchStopJobRunRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchStopJobRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
