import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeServiceRequestSchema, ResumeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerResumeServiceRouter = t.router({
  postXAmzTargetAppRunnerResumeService: t.procedure
    .input(ResumeServiceRequestSchema)
    .output(ResumeServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
