import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeQuerySuggestionsBlockListRequestSchema,
  DescribeQuerySuggestionsBlockListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList: t.procedure
    .input(DescribeQuerySuggestionsBlockListRequestSchema)
    .output(DescribeQuerySuggestionsBlockListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
