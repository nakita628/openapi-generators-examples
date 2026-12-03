import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDirectConnectGatewayRequestSchema,
  UpdateDirectConnectGatewayResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceUpdateDirectConnectGateway: t.procedure
    .input(UpdateDirectConnectGatewayRequestSchema)
    .output(UpdateDirectConnectGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
