import { initTRPC, TRPCError } from '@trpc/server'
import { AllocatePrivateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocatePrivateVirtualInterface: t.procedure
    .input(AllocatePrivateVirtualInterfaceRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
