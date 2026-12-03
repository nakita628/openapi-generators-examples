import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
