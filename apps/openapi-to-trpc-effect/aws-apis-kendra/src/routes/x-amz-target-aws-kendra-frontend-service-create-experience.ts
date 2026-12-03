import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateExperienceRequestSchema, CreateExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateExperience: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExperienceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExperienceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
