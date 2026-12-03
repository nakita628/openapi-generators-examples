import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateQuerySuggestionsBlockListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockList: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateQuerySuggestionsBlockListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
