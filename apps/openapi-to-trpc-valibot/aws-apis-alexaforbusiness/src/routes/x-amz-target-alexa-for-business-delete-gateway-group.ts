import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGatewayGroupRequestSchema, DeleteGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteGatewayGroup: t.procedure
    .input(DeleteGatewayGroupRequestSchema)
    .output(DeleteGatewayGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
