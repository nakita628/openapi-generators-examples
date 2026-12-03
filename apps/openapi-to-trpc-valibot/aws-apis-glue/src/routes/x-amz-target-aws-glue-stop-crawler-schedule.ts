import { initTRPC, TRPCError } from '@trpc/server'
import { StopCrawlerScheduleRequestSchema, StopCrawlerScheduleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueStopCrawlerSchedule: t.procedure
    .input(StopCrawlerScheduleRequestSchema)
    .output(StopCrawlerScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
