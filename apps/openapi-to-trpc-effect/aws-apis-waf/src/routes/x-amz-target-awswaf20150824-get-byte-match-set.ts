import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetByteMatchSetRequestSchema, GetByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
