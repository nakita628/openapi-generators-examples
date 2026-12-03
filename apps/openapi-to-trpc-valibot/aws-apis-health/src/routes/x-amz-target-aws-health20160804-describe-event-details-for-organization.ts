import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEventDetailsForOrganizationRequestSchema,
  DescribeEventDetailsForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization: t.procedure
    .input(DescribeEventDetailsForOrganizationRequestSchema)
    .output(DescribeEventDetailsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
