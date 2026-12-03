import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionSchema, CreateConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateConnectionRouter = t.router({
  postXAmzTargetOvertureServiceCreateConnection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
