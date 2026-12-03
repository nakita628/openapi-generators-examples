import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDeviceFleetReportRequestSchema,
  GetDeviceFleetReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetDeviceFleetReportRouter = t.router({
  postXAmzTargetSageMakerGetDeviceFleetReport: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeviceFleetReportRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeviceFleetReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
