import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegexMatchSetRequestSchema, GetRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRegexMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegexMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegexMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
