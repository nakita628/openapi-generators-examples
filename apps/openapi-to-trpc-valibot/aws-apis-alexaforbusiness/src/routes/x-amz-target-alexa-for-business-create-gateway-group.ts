import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGatewayGroupRequestSchema, CreateGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateGatewayGroup: t.procedure
    .input(CreateGatewayGroupRequestSchema)
    .output(CreateGatewayGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
