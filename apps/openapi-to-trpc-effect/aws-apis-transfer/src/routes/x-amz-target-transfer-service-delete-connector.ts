import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConnectorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteConnectorRouter = t.router({
  postXAmzTargetTransferServiceDeleteConnector: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
