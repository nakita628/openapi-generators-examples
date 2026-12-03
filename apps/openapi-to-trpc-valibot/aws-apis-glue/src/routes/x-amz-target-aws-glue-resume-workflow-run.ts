import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeWorkflowRunRequestSchema, ResumeWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueResumeWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueResumeWorkflowRun: t.procedure
    .input(ResumeWorkflowRunRequestSchema)
    .output(ResumeWorkflowRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
