import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDeviceRequestSchema, DescribeDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDeviceRouter = t.router({
  postXAmzTargetSageMakerDescribeDevice: t.procedure
    .input(DescribeDeviceRequestSchema)
    .output(DescribeDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
