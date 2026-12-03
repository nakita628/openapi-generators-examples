import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeElasticLoadBalancersRequestSchema,
  DescribeElasticLoadBalancersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeElasticLoadBalancersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancers: t.procedure
    .input(DescribeElasticLoadBalancersRequestSchema)
    .output(DescribeElasticLoadBalancersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
