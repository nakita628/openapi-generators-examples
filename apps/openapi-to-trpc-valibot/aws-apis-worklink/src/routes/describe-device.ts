import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const describeDeviceRouter = t.router({
  postDescribeDevice: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("A unique identifier for a registered user's device."),
        ),
      }),
    )
    .output(DescribeDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
