import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePolicyRequestSchema, DescribePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribePolicy: t.procedure
    .input(DescribePolicyRequestSchema)
    .output(DescribePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
