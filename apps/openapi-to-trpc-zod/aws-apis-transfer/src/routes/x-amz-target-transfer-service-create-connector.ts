import { initTRPC, TRPCError } from '@trpc/server'
import { CreateConnectorRequestSchema, CreateConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateConnectorRouter = t.router({
  postXAmzTargetTransferServiceCreateConnector: t.procedure
    .input(CreateConnectorRequestSchema)
    .output(CreateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
