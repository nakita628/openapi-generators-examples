import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTrustedAdvisorCheckResultRequestSchema,
  DescribeTrustedAdvisorCheckResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult: t.procedure
    .input(DescribeTrustedAdvisorCheckResultRequestSchema)
    .output(DescribeTrustedAdvisorCheckResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
