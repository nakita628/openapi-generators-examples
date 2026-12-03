import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateQuerySuggestionsConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateQuerySuggestionsConfigRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
