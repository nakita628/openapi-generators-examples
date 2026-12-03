import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateBusinessReportScheduleRequestSchema,
  UpdateBusinessReportScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateBusinessReportScheduleRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBusinessReportScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBusinessReportScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
