import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePrivateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreatePrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreatePrivateVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrivateVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
