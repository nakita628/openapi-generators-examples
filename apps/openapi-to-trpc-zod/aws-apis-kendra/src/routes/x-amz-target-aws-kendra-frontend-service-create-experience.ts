import { initTRPC, TRPCError } from '@trpc/server'
import { CreateExperienceRequestSchema, CreateExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateExperience: t.procedure
    .input(CreateExperienceRequestSchema)
    .output(CreateExperienceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
