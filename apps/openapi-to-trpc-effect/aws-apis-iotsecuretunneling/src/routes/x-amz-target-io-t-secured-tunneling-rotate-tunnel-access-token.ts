import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RotateTunnelAccessTokenRequestSchema,
  RotateTunnelAccessTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(RotateTunnelAccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(RotateTunnelAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
