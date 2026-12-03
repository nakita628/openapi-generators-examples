import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateConnectorRequestSchema, UpdateConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateConnectorRouter = t.router({
  postXAmzTargetTransferServiceUpdateConnector: t.procedure
    .input(UpdateConnectorRequestSchema)
    .output(UpdateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
