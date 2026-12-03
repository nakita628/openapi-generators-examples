import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachInstancesToLoadBalancerRequestSchema,
  AttachInstancesToLoadBalancerResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachInstancesToLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128AttachInstancesToLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(AttachInstancesToLoadBalancerRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachInstancesToLoadBalancerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
