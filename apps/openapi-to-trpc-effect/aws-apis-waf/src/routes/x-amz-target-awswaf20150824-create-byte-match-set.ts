import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateByteMatchSetRequestSchema, CreateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
