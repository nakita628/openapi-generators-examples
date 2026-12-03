import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClearQuerySuggestionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(ClearQuerySuggestionsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
