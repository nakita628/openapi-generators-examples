import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(DescribeDevicePolicyConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
