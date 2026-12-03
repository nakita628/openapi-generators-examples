import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCustomRoutingListenerRequestSchema,
  UpdateCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCustomRoutingListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCustomRoutingListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
