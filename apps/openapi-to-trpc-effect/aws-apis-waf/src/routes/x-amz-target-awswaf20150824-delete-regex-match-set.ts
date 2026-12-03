import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRegexMatchSetRequestSchema, DeleteRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRegexMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegexMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegexMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
