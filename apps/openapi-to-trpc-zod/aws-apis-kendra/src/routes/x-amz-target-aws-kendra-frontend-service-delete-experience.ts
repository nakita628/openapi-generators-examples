import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteExperienceRequestSchema, DeleteExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteExperience: t.procedure
    .input(DeleteExperienceRequestSchema)
    .output(DeleteExperienceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
