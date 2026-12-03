import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBusinessReportScheduleRequestSchema,
  CreateBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateBusinessReportSchedule: t.procedure
    .input(CreateBusinessReportScheduleRequestSchema)
    .output(CreateBusinessReportScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
