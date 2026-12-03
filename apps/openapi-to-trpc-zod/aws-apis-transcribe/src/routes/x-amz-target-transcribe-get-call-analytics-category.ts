import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCallAnalyticsCategoryRequestSchema,
  GetCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeGetCallAnalyticsCategory: t.procedure
    .input(GetCallAnalyticsCategoryRequestSchema)
    .output(GetCallAnalyticsCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
