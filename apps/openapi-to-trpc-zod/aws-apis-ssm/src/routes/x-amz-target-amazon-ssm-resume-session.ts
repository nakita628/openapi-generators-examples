import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeSessionRequestSchema, ResumeSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMResumeSessionRouter = t.router({
  postXAmzTargetAmazonSSMResumeSession: t.procedure
    .input(ResumeSessionRequestSchema)
    .output(ResumeSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
