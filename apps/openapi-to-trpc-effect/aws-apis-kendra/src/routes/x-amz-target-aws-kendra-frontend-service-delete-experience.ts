import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteExperienceRequestSchema, DeleteExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteExperience: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteExperienceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteExperienceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
