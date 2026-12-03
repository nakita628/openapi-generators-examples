import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutCorsPolicyInputSchema, PutCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutCorsPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutCorsPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutCorsPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
