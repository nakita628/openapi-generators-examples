import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExperienceRequestSchema, DescribeExperienceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeExperienceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeExperience: t.procedure
    .input(DescribeExperienceRequestSchema)
    .output(DescribeExperienceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
