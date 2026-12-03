import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartCrawlerScheduleRequestSchema,
  StartCrawlerScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueStartCrawlerSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(StartCrawlerScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(StartCrawlerScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
