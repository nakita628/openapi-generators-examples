import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCrawlerScheduleRequestSchema,
  UpdateCrawlerScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueUpdateCrawlerSchedule: t.procedure
    .input(UpdateCrawlerScheduleRequestSchema)
    .output(UpdateCrawlerScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
