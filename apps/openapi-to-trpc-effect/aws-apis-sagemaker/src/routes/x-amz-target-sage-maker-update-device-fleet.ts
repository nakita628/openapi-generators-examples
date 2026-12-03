import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerUpdateDeviceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDeviceFleetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
