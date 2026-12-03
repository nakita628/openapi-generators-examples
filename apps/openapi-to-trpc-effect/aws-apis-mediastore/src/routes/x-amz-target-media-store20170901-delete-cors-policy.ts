import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCorsPolicyInputSchema, DeleteCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteCorsPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCorsPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteCorsPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
