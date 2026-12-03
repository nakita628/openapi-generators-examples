import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDirectConnectGatewayRequestSchema,
  UpdateDirectConnectGatewayResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceUpdateDirectConnectGateway: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDirectConnectGatewayRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDirectConnectGatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
