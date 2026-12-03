import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopWorkflowRunRequestSchema, StopWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueStopWorkflowRun: t.procedure
    .input(Schema.toStandardSchemaV1(StopWorkflowRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StopWorkflowRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
