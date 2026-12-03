import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRegexMatchSetRequestSchema, UpdateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRegexMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRegexMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
