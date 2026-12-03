import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteBusinessReportScheduleRequestSchema,
  DeleteBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule: t.procedure
    .input(DeleteBusinessReportScheduleRequestSchema)
    .output(DeleteBusinessReportScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
