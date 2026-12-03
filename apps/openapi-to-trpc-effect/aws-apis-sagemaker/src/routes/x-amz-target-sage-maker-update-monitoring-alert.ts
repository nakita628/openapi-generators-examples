import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMonitoringAlertRequestSchema,
  UpdateMonitoringAlertResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateMonitoringAlertRouter = t.router({
  postXAmzTargetSageMakerUpdateMonitoringAlert: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMonitoringAlertRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMonitoringAlertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
