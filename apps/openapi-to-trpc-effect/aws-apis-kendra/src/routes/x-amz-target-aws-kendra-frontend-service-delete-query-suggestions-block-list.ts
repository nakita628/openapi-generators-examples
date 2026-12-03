import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteQuerySuggestionsBlockListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockList: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteQuerySuggestionsBlockListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
