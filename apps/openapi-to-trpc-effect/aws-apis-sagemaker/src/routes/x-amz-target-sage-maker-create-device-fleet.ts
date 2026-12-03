import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerCreateDeviceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeviceFleetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
