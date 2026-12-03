import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionSchema, DisassociateConnectionFromLagRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDisassociateConnectionFromLagRouter = t.router({
  postXAmzTargetOvertureServiceDisassociateConnectionFromLag: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateConnectionFromLagRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
