import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocateHostedConnectionRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateHostedConnectionRouter = t.router({
  postXAmzTargetOvertureServiceAllocateHostedConnection: t.procedure
    .input(Schema.toStandardSchemaV1(AllocateHostedConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
