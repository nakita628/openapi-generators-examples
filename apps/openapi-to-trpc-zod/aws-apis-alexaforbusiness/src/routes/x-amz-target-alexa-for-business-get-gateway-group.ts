import { initTRPC, TRPCError } from '@trpc/server'
import { GetGatewayGroupRequestSchema, GetGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessGetGatewayGroup: t.procedure
    .input(GetGatewayGroupRequestSchema)
    .output(GetGatewayGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
