import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteListenerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteListener: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteListenerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
