import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCreateAccountStatusRequestSchema,
  DescribeCreateAccountStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus: t.procedure
    .input(DescribeCreateAccountStatusRequestSchema)
    .output(DescribeCreateAccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
