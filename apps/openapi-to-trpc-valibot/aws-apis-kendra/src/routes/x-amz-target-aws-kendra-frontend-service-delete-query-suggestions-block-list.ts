import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteQuerySuggestionsBlockListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockList: t.procedure
    .input(DeleteQuerySuggestionsBlockListRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
