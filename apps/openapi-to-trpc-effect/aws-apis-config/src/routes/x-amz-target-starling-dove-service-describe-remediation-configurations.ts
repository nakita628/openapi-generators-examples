import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRemediationConfigurationsRequestSchema,
  DescribeRemediationConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRemediationConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRemediationConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
