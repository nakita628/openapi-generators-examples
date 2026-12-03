import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only images created on or after the specified time.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only images created on or before the specified time.',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only images modified on or after the specified time.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only images modified on or before the specified time.',
        ),
      ),
      'NameContains?': type(ImageNameContainsSchema).and(
        type('unknown').describe(
          'A filter that returns only images whose name contains the specified string.',
        ),
      ),
      'SortBy?': type(ImageSortBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
        ),
      ),
      'SortOrder?': type(ImageSortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>DESCENDING</code>.'),
      ),
    }),
  )
  .output(ListImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
