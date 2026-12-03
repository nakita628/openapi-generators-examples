import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EntityNameSchema,
  ListModelCardVersionsResponseSchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelCardVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelCardVersions',
    description: 'List existing versions of an Amazon SageMaker Model Card.',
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
              'Only list model card versions that were created after the time specified.',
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
              'Only list model card versions that were created before the time specified.',
            ),
          ),
        ]),
      ),
      ModelCardName: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('List model card versions for the model card with the specified name.'),
        ),
      ]),
      ModelCardStatus: v.optional(
        v.intersect([
          ModelCardStatusSchema,
          v.pipe(
            v.any(),
            v.description('Only list model card versions with the specified approval status.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ModelCardVersionSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Sort listed model card versions by version. Sorts by version by default.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          ModelCardSortOrderSchema,
          v.pipe(
            v.any(),
            v.description('Sort model card versions by ascending or descending order.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelCardVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
