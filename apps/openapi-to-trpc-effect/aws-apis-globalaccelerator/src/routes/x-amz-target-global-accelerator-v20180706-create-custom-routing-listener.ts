import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomRoutingListenerRequestSchema,
  CreateCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomRoutingListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomRoutingListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
