import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeDevicePolicyConfigurationResponseSchema } from '../components'

export const postDescribeDevicePolicyConfiguration = os
  .route({
    method: 'POST',
    path: '/describeDevicePolicyConfiguration',
    description: 'Describes the device policy configuration for the specified fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(DescribeDevicePolicyConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
