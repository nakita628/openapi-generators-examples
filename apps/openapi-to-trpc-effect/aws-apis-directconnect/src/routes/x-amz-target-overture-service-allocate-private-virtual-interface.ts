import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocatePrivateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocatePrivateVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(AllocatePrivateVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
