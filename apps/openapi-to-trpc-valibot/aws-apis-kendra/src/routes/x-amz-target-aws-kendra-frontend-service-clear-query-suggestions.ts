import { initTRPC, TRPCError } from '@trpc/server'
import { ClearQuerySuggestionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestions: t.procedure
    .input(ClearQuerySuggestionsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
