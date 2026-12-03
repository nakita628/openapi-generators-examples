import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDirectConnectGatewayRequestSchema,
  DeleteDirectConnectGatewayResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceDeleteDirectConnectGateway: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
