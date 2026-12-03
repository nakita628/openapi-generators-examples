import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloseTunnelRequestSchema, CloseTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingCloseTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingCloseTunnel: t.procedure
    .input(Schema.toStandardSchemaV1(CloseTunnelRequestSchema))
    .output(Schema.toStandardSchemaV1(CloseTunnelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
