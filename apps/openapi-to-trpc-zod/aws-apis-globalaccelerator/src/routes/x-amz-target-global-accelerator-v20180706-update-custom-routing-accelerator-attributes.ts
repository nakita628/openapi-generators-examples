import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCustomRoutingAcceleratorAttributesRequestSchema,
  UpdateCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes: t.procedure
      .input(UpdateCustomRoutingAcceleratorAttributesRequestSchema)
      .output(UpdateCustomRoutingAcceleratorAttributesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
