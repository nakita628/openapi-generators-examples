import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListRegexPatternSetsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListRegexPatternSets: t.procedure
    .input(ListRegexPatternSetsRequestSchema)
    .output(ListRegexPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
