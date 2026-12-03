import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccessControlConfigurationRequestSchema,
  DescribeAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfiguration: t.procedure
    .input(DescribeAccessControlConfigurationRequestSchema)
    .output(DescribeAccessControlConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
