import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OpenTunnelRequestSchema, OpenTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingOpenTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingOpenTunnel: t.procedure
    .input(Schema.toStandardSchemaV1(OpenTunnelRequestSchema))
    .output(Schema.toStandardSchemaV1(OpenTunnelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
