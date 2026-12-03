import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRegexPatternSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRegexPatternSets: t.procedure
    .input(ListRegexPatternSetsRequestSchema)
    .output(ListRegexPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
