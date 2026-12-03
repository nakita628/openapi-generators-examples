import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLoadBalancersRequestSchema, GetLoadBalancersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancersRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancers: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoadBalancersRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoadBalancersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
