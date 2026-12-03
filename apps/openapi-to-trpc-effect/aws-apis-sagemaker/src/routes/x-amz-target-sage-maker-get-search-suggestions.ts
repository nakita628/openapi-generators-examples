import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSearchSuggestionsRequestSchema,
  GetSearchSuggestionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetSearchSuggestionsRouter = t.router({
  postXAmzTargetSageMakerGetSearchSuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(GetSearchSuggestionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSearchSuggestionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
