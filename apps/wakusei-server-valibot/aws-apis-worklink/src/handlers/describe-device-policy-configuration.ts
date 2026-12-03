import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(DescribeDevicePolicyConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
