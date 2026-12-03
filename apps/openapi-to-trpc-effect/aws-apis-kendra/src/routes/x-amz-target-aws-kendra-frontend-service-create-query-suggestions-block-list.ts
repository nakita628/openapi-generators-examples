import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateQuerySuggestionsBlockListRequestSchema,
  CreateQuerySuggestionsBlockListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockList: t.procedure
    .input(Schema.toStandardSchemaV1(CreateQuerySuggestionsBlockListRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateQuerySuggestionsBlockListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
