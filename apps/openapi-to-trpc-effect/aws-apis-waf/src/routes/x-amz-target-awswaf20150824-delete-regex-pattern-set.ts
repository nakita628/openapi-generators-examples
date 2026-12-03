import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
