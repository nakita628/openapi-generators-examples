import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateListenerRequestSchema, UpdateListenerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateListener: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
