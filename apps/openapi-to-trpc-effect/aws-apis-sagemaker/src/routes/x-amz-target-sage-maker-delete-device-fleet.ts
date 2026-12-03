import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerDeleteDeviceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeviceFleetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
