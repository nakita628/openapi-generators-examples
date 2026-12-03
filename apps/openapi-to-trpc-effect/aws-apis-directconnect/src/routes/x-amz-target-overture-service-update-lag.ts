import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LagSchema, UpdateLagRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateLagRouter = t.router({
  postXAmzTargetOvertureServiceUpdateLag: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLagRequestSchema))
    .output(Schema.toStandardSchemaV1(LagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
