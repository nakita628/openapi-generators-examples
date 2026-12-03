import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeVirtualInterfacesRequestSchema, VirtualInterfacesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeVirtualInterfacesRouter = t.router({
  postXAmzTargetOvertureServiceDescribeVirtualInterfaces: t.procedure
    .input(DescribeVirtualInterfacesRequestSchema)
    .output(VirtualInterfacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
