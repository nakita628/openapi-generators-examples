import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLagRequestSchema, LagSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateLagRouter = t.router({
  postXAmzTargetOvertureServiceCreateLag: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLagRequestSchema))
    .output(Schema.toStandardSchemaV1(LagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
