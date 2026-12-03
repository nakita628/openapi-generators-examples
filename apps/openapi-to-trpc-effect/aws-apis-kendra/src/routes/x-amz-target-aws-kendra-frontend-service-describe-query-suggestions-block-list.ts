import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeQuerySuggestionsBlockListRequestSchema,
  DescribeQuerySuggestionsBlockListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeQuerySuggestionsBlockListRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeQuerySuggestionsBlockListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
