import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRegexPatternSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRegexPatternSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListRegexPatternSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRegexPatternSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
