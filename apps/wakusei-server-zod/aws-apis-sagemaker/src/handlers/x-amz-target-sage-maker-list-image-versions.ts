import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ImageNameSchema,
  ImageVersionSortBySchema,
  ImageVersionSortOrderSchema,
  ListImageVersionsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListImageVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListImageVersions',
    description:
      'Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time.',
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
              description:
                'A filter that returns only versions created on or after the specified time.',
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
                'A filter that returns only versions created on or before the specified time.',
            }),
        )
        .exactOptional(),
      ImageName: z.intersection(
        ImageNameSchema,
        z.any().meta({ description: 'The name of the image to list the versions of.' }),
      ),
      LastModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only versions modified on or after the specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only versions modified on or before the specified time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ImageVersionSortBySchema,
          z
            .any()
            .meta({
              description:
                'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          ImageVersionSortOrderSchema,
          z
            .any()
            .meta({ description: 'The sort order. The default value is <code>DESCENDING</code>.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListImageVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
