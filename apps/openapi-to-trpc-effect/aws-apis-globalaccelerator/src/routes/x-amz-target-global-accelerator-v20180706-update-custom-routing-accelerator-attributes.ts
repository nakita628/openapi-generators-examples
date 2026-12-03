import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCustomRoutingAcceleratorAttributesRequestSchema,
  UpdateCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateCustomRoutingAcceleratorAttributesRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateCustomRoutingAcceleratorAttributesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
