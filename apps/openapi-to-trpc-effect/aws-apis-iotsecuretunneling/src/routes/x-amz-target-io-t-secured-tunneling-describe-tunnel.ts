import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTunnelRequestSchema, DescribeTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingDescribeTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingDescribeTunnel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTunnelRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTunnelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
