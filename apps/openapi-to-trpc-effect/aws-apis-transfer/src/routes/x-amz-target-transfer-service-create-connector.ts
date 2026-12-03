import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateConnectorRequestSchema, CreateConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateConnectorRouter = t.router({
  postXAmzTargetTransferServiceCreateConnector: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
