import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only images created on or after the specified time.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only images created on or before the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only images modified on or after the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only images modified on or before the specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          ImageNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only images whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ImageSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          ImageSortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order. The default value is <code>DESCENDING</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
