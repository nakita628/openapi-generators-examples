import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeElasticLoadBalancersRequestSchema,
  DescribeElasticLoadBalancersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeElasticLoadBalancersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancers: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeElasticLoadBalancersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeElasticLoadBalancersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
