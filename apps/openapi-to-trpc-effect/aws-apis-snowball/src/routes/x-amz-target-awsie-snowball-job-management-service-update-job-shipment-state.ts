import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateJobShipmentStateRequestSchema,
  UpdateJobShipmentStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateJobShipmentStateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateJobShipmentStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
