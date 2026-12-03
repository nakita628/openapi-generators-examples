import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetachInstancesFromLoadBalancerRequestSchema,
  DetachInstancesFromLoadBalancerResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachInstancesFromLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(DetachInstancesFromLoadBalancerRequestSchema))
    .output(Schema.toStandardSchemaV1(DetachInstancesFromLoadBalancerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
