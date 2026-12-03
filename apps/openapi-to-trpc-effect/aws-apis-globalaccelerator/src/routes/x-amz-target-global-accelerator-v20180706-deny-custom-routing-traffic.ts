import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DenyCustomRoutingTrafficRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic: t.procedure
    .input(Schema.toStandardSchemaV1(DenyCustomRoutingTrafficRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
