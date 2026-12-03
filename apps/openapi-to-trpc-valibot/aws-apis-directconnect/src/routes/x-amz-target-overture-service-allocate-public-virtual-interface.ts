import { initTRPC, TRPCError } from '@trpc/server'
import { AllocatePublicVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocatePublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocatePublicVirtualInterface: t.procedure
    .input(AllocatePublicVirtualInterfaceRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
