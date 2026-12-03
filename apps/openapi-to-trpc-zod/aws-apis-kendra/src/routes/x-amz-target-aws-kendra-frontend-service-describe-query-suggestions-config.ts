import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeQuerySuggestionsConfigRequestSchema,
  DescribeQuerySuggestionsConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfig: t.procedure
    .input(DescribeQuerySuggestionsConfigRequestSchema)
    .output(DescribeQuerySuggestionsConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
