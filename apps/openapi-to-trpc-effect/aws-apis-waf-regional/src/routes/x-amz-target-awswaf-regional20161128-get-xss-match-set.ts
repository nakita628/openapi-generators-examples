import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetXssMatchSetRequestSchema, GetXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
