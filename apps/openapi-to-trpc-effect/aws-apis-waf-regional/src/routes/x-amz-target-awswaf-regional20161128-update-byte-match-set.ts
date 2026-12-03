import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateByteMatchSetRequestSchema, UpdateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateByteMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateByteMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
