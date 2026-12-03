import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionSchema, DeleteConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteConnectionRouter = t.router({
  postXAmzTargetOvertureServiceDeleteConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
