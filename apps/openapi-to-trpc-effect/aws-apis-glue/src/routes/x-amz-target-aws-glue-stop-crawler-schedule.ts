import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopCrawlerScheduleRequestSchema, StopCrawlerScheduleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueStopCrawlerSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(StopCrawlerScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(StopCrawlerScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
