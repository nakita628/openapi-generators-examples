import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetByteMatchSetRequestSchema, GetByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
