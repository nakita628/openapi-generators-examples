import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
