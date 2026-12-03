import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetQuerySuggestionsRequestSchema, GetQuerySuggestionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(GetQuerySuggestionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetQuerySuggestionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
