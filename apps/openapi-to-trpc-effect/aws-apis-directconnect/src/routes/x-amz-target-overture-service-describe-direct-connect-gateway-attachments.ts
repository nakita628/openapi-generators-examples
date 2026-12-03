import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDirectConnectGatewayAttachmentsRequestSchema,
  DescribeDirectConnectGatewayAttachmentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAttachmentsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAttachmentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
