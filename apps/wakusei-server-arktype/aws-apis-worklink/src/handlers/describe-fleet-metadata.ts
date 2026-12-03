import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeFleetMetadataResponseSchema } from '../components'

export const postDescribeFleetMetadata = os
  .route({
    method: 'POST',
    path: '/describeFleetMetadata',
    description:
      'Provides basic information for the specified fleet, excluding identity provider, networking, and device configuration details.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
    }),
  )
  .output(DescribeFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
