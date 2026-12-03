import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetXssMatchSetRequestSchema, GetXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
