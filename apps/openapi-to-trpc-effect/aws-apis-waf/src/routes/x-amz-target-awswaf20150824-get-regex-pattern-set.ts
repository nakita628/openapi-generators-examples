import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
