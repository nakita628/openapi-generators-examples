import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ImageNameContainsSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ListImagesResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListImagesRouter = t.router({
  postXAmzTargetSageMakerListImages: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only images created on or after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only images created on or before the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only images modified on or after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only images modified on or before the specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            ImageNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only images whose name contains the specified string.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ImageSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            ImageSortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>DESCENDING</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
