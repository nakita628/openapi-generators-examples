import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateEntitiesFromExperienceRequestSchema,
  DisassociateEntitiesFromExperienceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperience: t.procedure
    .input(DisassociateEntitiesFromExperienceRequestSchema)
    .output(DisassociateEntitiesFromExperienceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
