import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
