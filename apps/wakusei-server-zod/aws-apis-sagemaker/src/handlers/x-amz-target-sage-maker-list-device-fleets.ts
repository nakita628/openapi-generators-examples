import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListDeviceFleets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDeviceFleets',
    description: 'Returns a list of devices in the fleet.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description: 'Filter fleets where packaging job was created after specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'Filter fleets where the edge packaging job was created before specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z.any().meta({ description: 'Select fleets where the job was updated after X' }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          TimestampSchema,
          z.any().meta({ description: 'Select fleets where the job was updated before X' }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NameContainsSchema,
          z
            .any()
            .meta({
              description: 'Filter for fleets containing this name in their fleet device name.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ListDeviceFleetsSortBySchema,
          z.any().meta({ description: 'The column to sort by.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(SortOrderSchema, z.any().meta({ description: 'What direction to sort in.' }))
        .exactOptional(),
    }),
  )
  .output(ListDeviceFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
