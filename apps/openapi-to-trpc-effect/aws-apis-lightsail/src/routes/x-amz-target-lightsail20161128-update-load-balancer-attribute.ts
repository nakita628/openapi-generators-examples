import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLoadBalancerAttributeRequestSchema,
  UpdateLoadBalancerAttributeResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateLoadBalancerAttributeRouter = t.router({
  postXAmzTargetLightsail20161128UpdateLoadBalancerAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLoadBalancerAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLoadBalancerAttributeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
