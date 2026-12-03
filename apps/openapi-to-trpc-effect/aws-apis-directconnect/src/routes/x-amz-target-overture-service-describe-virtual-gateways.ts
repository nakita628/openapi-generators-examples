import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VirtualGatewaysSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeVirtualGatewaysRouter = t.router({
  postXAmzTargetOvertureServiceDescribeVirtualGateways: t.procedure
    .output(Schema.toStandardSchemaV1(VirtualGatewaysSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
