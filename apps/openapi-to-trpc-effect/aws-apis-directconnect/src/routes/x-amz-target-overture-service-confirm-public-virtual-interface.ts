import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfirmPublicVirtualInterfaceRequestSchema,
  ConfirmPublicVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmPublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmPublicVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmPublicVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmPublicVirtualInterfaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
