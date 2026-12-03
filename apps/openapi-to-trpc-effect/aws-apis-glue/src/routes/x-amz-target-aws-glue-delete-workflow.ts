import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkflowRequestSchema, DeleteWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteWorkflowRouter = t.router({
  postXAmzTargetAWSGlueDeleteWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
