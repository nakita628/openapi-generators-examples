import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateXssMatchSetRequestSchema, UpdateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
