import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
