import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDirectConnectGatewayAttachmentsRequestSchema,
  DescribeDirectConnectGatewayAttachmentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachments: t.procedure
    .input(DescribeDirectConnectGatewayAttachmentsRequestSchema)
    .output(DescribeDirectConnectGatewayAttachmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
