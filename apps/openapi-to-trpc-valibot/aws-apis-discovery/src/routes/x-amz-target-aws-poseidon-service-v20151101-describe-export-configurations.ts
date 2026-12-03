import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeExportConfigurationsRequestSchema,
  DescribeExportConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations: t.procedure
    .input(DescribeExportConfigurationsRequestSchema)
    .output(DescribeExportConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
