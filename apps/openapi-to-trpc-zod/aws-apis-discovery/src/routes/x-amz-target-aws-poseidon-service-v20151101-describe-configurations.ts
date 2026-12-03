import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConfigurationsRequestSchema,
  DescribeConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations: t.procedure
    .input(DescribeConfigurationsRequestSchema)
    .output(DescribeConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
