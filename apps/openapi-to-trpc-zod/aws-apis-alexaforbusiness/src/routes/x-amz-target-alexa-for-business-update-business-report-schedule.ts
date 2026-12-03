import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateBusinessReportScheduleRequestSchema,
  UpdateBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule: t.procedure
    .input(UpdateBusinessReportScheduleRequestSchema)
    .output(UpdateBusinessReportScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
