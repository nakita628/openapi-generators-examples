import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocatePublicVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocatePublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocatePublicVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(AllocatePublicVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
