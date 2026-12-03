import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateXssMatchSetRequestSchema, CreateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
