import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateMacSecKeyRequestSchema, AssociateMacSecKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateMacSecKeyRouter = t.router({
  postXAmzTargetOvertureServiceAssociateMacSecKey: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateMacSecKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateMacSecKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
