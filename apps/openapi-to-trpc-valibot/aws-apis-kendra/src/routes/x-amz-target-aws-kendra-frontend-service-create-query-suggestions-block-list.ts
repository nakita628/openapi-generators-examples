import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateQuerySuggestionsBlockListRequestSchema,
  CreateQuerySuggestionsBlockListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockList: t.procedure
    .input(CreateQuerySuggestionsBlockListRequestSchema)
    .output(CreateQuerySuggestionsBlockListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
