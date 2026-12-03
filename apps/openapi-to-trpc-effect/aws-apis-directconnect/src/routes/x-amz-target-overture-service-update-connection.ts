import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionSchema, UpdateConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateConnectionRouter = t.router({
  postXAmzTargetOvertureServiceUpdateConnection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
