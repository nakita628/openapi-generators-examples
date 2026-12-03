import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateXssMatchSetRequestSchema, UpdateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
