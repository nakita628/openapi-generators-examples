import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerCreateDeviceFleet: t.procedure
    .input(CreateDeviceFleetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
