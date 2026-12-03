import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStackProvisioningParametersRequestSchema,
  DescribeStackProvisioningParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStackProvisioningParametersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStackProvisioningParameters: t.procedure
    .input(DescribeStackProvisioningParametersRequestSchema)
    .output(DescribeStackProvisioningParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
