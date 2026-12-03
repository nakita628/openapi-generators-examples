import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateQuerySuggestionsConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfig: t.procedure
    .input(UpdateQuerySuggestionsConfigRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
