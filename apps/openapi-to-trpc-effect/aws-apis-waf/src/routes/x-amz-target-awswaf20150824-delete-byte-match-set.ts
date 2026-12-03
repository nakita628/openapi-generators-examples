import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteByteMatchSetRequestSchema, DeleteByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
