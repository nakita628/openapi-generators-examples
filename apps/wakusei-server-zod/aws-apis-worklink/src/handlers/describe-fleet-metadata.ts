import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    }),
  )
  .output(DescribeFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
