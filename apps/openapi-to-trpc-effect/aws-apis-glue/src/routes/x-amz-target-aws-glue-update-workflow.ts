import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWorkflowRequestSchema, UpdateWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateWorkflowRouter = t.router({
  postXAmzTargetAWSGlueUpdateWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
