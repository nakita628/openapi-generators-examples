import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetTriggersRequestSchema, BatchGetTriggersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetTriggersRouter = t.router({
  postXAmzTargetAWSGlueBatchGetTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetTriggersRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetTriggersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
