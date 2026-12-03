import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCorsPolicyInputSchema, GetCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetCorsPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetCorsPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetCorsPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
