import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateEntitiesToExperienceRequestSchema,
  AssociateEntitiesToExperienceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperience: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateEntitiesToExperienceRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateEntitiesToExperienceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
