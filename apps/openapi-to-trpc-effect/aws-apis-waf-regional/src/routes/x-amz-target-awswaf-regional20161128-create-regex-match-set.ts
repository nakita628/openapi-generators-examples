import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRegexMatchSetRequestSchema, CreateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegexMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRegexMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
