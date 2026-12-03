import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAcceleratorRequestSchema, CreateAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
