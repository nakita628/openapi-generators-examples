import { initTRPC, TRPCError } from '@trpc/server'
import { CreateVpcConnectorRequestSchema, CreateVpcConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerCreateVpcConnector: t.procedure
    .input(CreateVpcConnectorRequestSchema)
    .output(CreateVpcConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
