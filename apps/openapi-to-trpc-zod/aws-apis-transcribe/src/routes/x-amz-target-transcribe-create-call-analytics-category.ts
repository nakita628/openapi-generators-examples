import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCallAnalyticsCategoryRequestSchema,
  CreateCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeCreateCallAnalyticsCategory: t.procedure
    .input(CreateCallAnalyticsCategoryRequestSchema)
    .output(CreateCallAnalyticsCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
