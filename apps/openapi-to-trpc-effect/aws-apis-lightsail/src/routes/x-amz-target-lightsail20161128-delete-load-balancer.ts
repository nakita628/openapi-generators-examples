import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLoadBalancerRequestSchema, DeleteLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128DeleteLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLoadBalancerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLoadBalancerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
