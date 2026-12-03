import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCustomRoutingListenerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCustomRoutingListenerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
