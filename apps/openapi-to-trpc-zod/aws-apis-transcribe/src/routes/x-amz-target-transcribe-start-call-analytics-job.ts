import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartCallAnalyticsJobRequestSchema,
  StartCallAnalyticsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeStartCallAnalyticsJob: t.procedure
    .input(StartCallAnalyticsJobRequestSchema)
    .output(StartCallAnalyticsJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
