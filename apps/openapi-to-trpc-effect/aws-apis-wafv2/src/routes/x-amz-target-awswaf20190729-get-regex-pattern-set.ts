import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729GetRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
