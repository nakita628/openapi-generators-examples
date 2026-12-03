import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateExperienceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateExperience: t.procedure
    .input(UpdateExperienceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
