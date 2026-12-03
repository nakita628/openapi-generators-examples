import { initTRPC, TRPCError } from '@trpc/server'
import { GetGatewayRequestSchema, GetGatewayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetGatewayRouter = t.router({
  postXAmzTargetAlexaForBusinessGetGateway: t.procedure
    .input(GetGatewayRequestSchema)
    .output(GetGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
