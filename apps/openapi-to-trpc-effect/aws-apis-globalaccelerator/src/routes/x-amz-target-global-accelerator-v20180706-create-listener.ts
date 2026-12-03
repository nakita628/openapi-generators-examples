import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateListenerRequestSchema, CreateListenerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateListener: t.procedure
    .input(Schema.toStandardSchemaV1(CreateListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
