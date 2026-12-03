import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateExperienceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateExperience: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateExperienceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
