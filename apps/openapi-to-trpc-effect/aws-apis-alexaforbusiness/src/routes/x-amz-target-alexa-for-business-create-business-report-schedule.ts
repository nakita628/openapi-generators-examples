import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBusinessReportScheduleRequestSchema,
  CreateBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateBusinessReportSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBusinessReportScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBusinessReportScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
