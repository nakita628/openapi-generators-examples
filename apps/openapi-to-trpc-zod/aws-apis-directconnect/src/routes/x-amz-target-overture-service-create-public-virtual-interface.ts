import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePublicVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreatePublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreatePublicVirtualInterface: t.procedure
    .input(CreatePublicVirtualInterfaceRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
