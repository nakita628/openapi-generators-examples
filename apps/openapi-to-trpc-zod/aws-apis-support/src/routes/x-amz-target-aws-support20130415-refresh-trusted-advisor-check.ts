import { initTRPC, TRPCError } from '@trpc/server'
import {
  RefreshTrustedAdvisorCheckRequestSchema,
  RefreshTrustedAdvisorCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckRouter = t.router({
  postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck: t.procedure
    .input(RefreshTrustedAdvisorCheckRequestSchema)
    .output(RefreshTrustedAdvisorCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
