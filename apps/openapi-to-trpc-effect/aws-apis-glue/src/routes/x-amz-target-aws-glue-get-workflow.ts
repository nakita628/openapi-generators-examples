import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkflowRequestSchema, GetWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(GetWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
