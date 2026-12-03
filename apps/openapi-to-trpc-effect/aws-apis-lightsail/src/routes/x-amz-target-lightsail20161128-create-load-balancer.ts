import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLoadBalancerRequestSchema, CreateLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128CreateLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLoadBalancerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLoadBalancerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
