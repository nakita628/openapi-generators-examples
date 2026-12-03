import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteXssMatchSetRequestSchema, DeleteXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
