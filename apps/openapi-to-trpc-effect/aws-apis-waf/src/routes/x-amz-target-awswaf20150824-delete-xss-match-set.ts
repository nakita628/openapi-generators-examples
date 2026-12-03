import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteXssMatchSetRequestSchema, DeleteXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteXssMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteXssMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteXssMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
