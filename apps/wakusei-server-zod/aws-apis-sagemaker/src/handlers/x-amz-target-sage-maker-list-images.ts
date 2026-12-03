import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ImageNameContainsSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ListImagesResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListImages',
    description:
      'Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string.',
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
                'A filter that returns only images created on or after the specified time.',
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
                'A filter that returns only images created on or before the specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only images modified on or after the specified time.',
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
                'A filter that returns only images modified on or before the specified time.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          ImageNameContainsSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only images whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ImageSortBySchema,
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
          ImageSortOrderSchema,
          z
            .any()
            .meta({ description: 'The sort order. The default value is <code>DESCENDING</code>.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
