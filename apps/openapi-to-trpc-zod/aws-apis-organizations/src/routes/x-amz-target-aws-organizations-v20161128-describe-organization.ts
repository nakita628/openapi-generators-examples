import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeOrganization: t.procedure
    .output(DescribeOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
