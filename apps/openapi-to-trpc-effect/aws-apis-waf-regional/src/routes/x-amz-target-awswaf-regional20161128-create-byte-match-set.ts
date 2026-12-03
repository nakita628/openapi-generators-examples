import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateByteMatchSetRequestSchema, CreateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
