import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAcceleratorAttributesRequestSchema,
  UpdateAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAcceleratorAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAcceleratorAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
