import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExperienceRequestSchema, DescribeExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeExperience: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExperienceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExperienceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
