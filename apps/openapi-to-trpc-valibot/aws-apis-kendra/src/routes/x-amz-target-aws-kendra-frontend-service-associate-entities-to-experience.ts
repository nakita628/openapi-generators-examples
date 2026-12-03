import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateEntitiesToExperienceRequestSchema,
  AssociateEntitiesToExperienceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperience: t.procedure
    .input(AssociateEntitiesToExperienceRequestSchema)
    .output(AssociateEntitiesToExperienceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
