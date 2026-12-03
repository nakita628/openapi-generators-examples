import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateHostedConnectionRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateHostedConnectionRouter = t.router({
  postXAmzTargetOvertureServiceAssociateHostedConnection: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateHostedConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
