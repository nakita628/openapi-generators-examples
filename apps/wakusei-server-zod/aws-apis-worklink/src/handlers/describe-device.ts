import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DeviceId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: "A unique identifier for a registered user's device." }),
    }),
  )
  .output(DescribeDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
