import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The Amazon Resource Name (ARN) of the fleet.'),
      ),
    }),
  )
  .output(DescribeFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
