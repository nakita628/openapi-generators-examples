import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfirmConnectionRequestSchema, ConfirmConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmConnectionRouter = t.router({
  postXAmzTargetOvertureServiceConfirmConnection: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
