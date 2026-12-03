import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRegexMatchSetRequestSchema, CreateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRegexMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegexMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRegexMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
