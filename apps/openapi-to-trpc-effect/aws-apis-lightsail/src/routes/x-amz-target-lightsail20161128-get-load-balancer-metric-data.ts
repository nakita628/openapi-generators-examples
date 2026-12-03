import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoadBalancerMetricDataRequestSchema,
  GetLoadBalancerMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoadBalancerMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoadBalancerMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
