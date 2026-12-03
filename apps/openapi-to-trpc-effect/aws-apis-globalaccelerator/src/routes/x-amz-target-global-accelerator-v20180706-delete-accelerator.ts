import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAcceleratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAcceleratorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
