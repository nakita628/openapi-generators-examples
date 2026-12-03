import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfirmTransitVirtualInterfaceRequestSchema,
  ConfirmTransitVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmTransitVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmTransitVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmTransitVirtualInterfaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
