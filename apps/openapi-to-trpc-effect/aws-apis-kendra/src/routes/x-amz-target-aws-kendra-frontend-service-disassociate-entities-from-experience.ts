import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateEntitiesFromExperienceRequestSchema,
  DisassociateEntitiesFromExperienceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperience: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateEntitiesFromExperienceRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateEntitiesFromExperienceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
