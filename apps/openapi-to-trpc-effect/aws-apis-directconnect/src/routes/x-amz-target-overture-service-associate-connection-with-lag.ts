import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateConnectionWithLagRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateConnectionWithLagRouter = t.router({
  postXAmzTargetOvertureServiceAssociateConnectionWithLag: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateConnectionWithLagRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
