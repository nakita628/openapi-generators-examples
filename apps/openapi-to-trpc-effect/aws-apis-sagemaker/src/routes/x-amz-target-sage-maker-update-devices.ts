import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDevicesRouter = t.router({
  postXAmzTargetSageMakerUpdateDevices: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDevicesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
