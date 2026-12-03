import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLagRequestSchema, LagSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteLagRouter = t.router({
  postXAmzTargetOvertureServiceDeleteLag: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLagRequestSchema))
    .output(Schema.toStandardSchemaV1(LagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
