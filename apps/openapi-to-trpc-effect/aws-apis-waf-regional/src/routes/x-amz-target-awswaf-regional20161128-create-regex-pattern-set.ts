import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRegexPatternSetRequestSchema,
  CreateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
