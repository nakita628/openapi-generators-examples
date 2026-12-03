import { initTRPC, TRPCError } from '@trpc/server'
import { VirtualGatewaysSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeVirtualGatewaysRouter = t.router({
  postXAmzTargetOvertureServiceDescribeVirtualGateways: t.procedure
    .output(VirtualGatewaysSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
