import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLoadBalancerRequestSchema, GetLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoadBalancerRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoadBalancerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
