import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetWorkflowsRequestSchema, BatchGetWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetWorkflowsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetWorkflowsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetWorkflowsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
