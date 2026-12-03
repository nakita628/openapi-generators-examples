import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConnectorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteConnectorRouter = t.router({
  postXAmzTargetTransferServiceDeleteConnector: t.procedure
    .input(DeleteConnectorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
