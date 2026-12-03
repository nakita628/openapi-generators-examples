import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeDeviceResponseSchema } from '../components'

export const postDescribeDevice = os
  .route({
    method: 'POST',
    path: '/describeDevice',
    description: "Provides information about a user's device.",
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
