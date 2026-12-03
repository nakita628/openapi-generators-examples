import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeQuerySuggestionsConfigRequestSchema,
  DescribeQuerySuggestionsConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeQuerySuggestionsConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeQuerySuggestionsConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
