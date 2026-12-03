import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTrustedAdvisorCheckSummariesRequestSchema,
  DescribeTrustedAdvisorCheckSummariesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries: t.procedure
    .input(DescribeTrustedAdvisorCheckSummariesRequestSchema)
    .output(DescribeTrustedAdvisorCheckSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
