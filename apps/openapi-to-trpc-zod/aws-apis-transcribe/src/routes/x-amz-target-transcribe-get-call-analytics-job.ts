import { initTRPC, TRPCError } from '@trpc/server'
import { GetCallAnalyticsJobRequestSchema, GetCallAnalyticsJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeGetCallAnalyticsJob: t.procedure
    .input(GetCallAnalyticsJobRequestSchema)
    .output(GetCallAnalyticsJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
