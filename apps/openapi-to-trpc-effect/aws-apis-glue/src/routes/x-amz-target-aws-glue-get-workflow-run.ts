import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkflowRunRequestSchema, GetWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetWorkflowRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWorkflowRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
