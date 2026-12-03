import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeWorkflowRunRequestSchema, ResumeWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueResumeWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueResumeWorkflowRun: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeWorkflowRunRequestSchema))
    .output(Schema.toStandardSchemaV1(ResumeWorkflowRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
