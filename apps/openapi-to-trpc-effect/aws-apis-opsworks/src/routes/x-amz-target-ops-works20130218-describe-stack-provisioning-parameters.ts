import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStackProvisioningParametersRequestSchema,
  DescribeStackProvisioningParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStackProvisioningParametersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStackProvisioningParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStackProvisioningParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStackProvisioningParametersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
