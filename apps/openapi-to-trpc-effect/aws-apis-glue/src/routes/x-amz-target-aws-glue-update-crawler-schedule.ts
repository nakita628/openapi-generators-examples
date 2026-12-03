import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCrawlerScheduleRequestSchema,
  UpdateCrawlerScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueUpdateCrawlerSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCrawlerScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCrawlerScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
