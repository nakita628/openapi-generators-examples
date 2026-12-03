import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDirectConnectGatewayRequestSchema,
  CreateDirectConnectGatewayResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceCreateDirectConnectGateway: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDirectConnectGatewayRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDirectConnectGatewayResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
