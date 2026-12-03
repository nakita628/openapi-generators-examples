import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveEndpointsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706RemoveEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706RemoveEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveEndpointsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
