import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCallAnalyticsCategoryRequestSchema,
  UpdateCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeUpdateCallAnalyticsCategory: t.procedure
    .input(UpdateCallAnalyticsCategoryRequestSchema)
    .output(UpdateCallAnalyticsCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
