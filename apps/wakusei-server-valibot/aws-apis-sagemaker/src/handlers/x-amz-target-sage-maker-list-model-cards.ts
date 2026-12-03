import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EntityNameSchema,
  ListModelCardsResponseSchema,
  ModelCardSortBySchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelCards = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelCards',
    description: 'List existing model cards.',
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
            v.description('Only list model cards that were created after the time specified.'),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Only list model cards that were created before the time specified.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description('Only list model cards with names that contain the specified string.'),
          ),
        ]),
      ),
      ModelCardStatus: v.optional(
        v.intersect([
          ModelCardStatusSchema,
          v.pipe(
            v.any(),
            v.description('Only list model cards with the specified approval status.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ModelCardSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Sort model cards by either name or creation time. Sorts by creation time by default.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          ModelCardSortOrderSchema,
          v.pipe(v.any(), v.description('Sort model cards by ascending or descending order.')),
        ]),
      ),
    }),
  )
  .output(ListModelCardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
