import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeregisterDevicesRouter = t.router({
  postXAmzTargetSageMakerDeregisterDevices: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterDevicesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
