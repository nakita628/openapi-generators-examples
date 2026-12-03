import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfirmPrivateVirtualInterfaceRequestSchema,
  ConfirmPrivateVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmPrivateVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmPrivateVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmPrivateVirtualInterfaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
