import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateJobShipmentStateRequestSchema,
  UpdateJobShipmentStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState: t.procedure
    .input(UpdateJobShipmentStateRequestSchema)
    .output(UpdateJobShipmentStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
