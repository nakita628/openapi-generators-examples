import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePublicVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreatePublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreatePublicVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePublicVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
