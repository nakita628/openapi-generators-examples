import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGatewayGroupRequestSchema, UpdateGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateGatewayGroup: t.procedure
    .input(UpdateGatewayGroupRequestSchema)
    .output(UpdateGatewayGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
