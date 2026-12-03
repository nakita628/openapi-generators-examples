import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAssociateVirtualInterface: t.procedure
    .input(AssociateVirtualInterfaceRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
