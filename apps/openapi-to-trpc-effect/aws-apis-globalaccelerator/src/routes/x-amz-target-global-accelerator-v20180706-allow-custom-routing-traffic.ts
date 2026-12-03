import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllowCustomRoutingTrafficRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic: t.procedure
    .input(Schema.toStandardSchemaV1(AllowCustomRoutingTrafficRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
