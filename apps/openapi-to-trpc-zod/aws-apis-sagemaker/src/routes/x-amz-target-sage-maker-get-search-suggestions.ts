import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSearchSuggestionsRequestSchema,
  GetSearchSuggestionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetSearchSuggestionsRouter = t.router({
  postXAmzTargetSageMakerGetSearchSuggestions: t.procedure
    .input(GetSearchSuggestionsRequestSchema)
    .output(GetSearchSuggestionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
