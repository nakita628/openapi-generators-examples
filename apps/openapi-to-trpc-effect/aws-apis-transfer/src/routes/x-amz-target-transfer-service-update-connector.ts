import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateConnectorRequestSchema, UpdateConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateConnectorRouter = t.router({
  postXAmzTargetTransferServiceUpdateConnector: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
