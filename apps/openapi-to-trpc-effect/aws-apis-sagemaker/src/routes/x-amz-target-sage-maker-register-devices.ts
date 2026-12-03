import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRegisterDevicesRouter = t.router({
  postXAmzTargetSageMakerRegisterDevices: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDevicesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
