import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAcceleratorRequestSchema, UpdateAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
