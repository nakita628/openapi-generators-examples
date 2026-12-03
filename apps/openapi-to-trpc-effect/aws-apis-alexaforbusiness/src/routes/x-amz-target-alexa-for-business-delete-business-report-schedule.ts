import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteBusinessReportScheduleRequestSchema,
  DeleteBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBusinessReportScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBusinessReportScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
