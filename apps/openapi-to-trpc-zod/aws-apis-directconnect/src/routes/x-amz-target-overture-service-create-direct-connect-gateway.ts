import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDirectConnectGatewayRequestSchema,
  CreateDirectConnectGatewayResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceCreateDirectConnectGateway: t.procedure
    .input(CreateDirectConnectGatewayRequestSchema)
    .output(CreateDirectConnectGatewayResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
