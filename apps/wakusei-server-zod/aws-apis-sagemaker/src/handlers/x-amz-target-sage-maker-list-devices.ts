import { os } from '@orpc/server'
import * as z from 'zod'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDevices',
    description: 'A list of devices.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      LatestHeartbeatAfter: z
        .intersection(
          TimestampSchema,
          z.any().meta({ description: 'Select fleets where the job was updated after X' }),
        )
        .exactOptional(),
      ModelName: z
        .intersection(
          EntityNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter that searches devices that contains this name in any of their models.',
            }),
        )
        .exactOptional(),
      DeviceFleetName: z
        .intersection(
          EntityNameSchema,
          z
            .any()
            .meta({
              description: 'Filter for fleets containing this name in their device fleet name.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
