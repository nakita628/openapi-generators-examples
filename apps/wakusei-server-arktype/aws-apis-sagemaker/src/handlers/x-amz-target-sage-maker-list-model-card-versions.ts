import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'Only list model card versions that were created after the time specified.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'Only list model card versions that were created before the time specified.',
        ),
      ),
      ModelCardName: type(EntityNameSchema).and(
        type('unknown').describe(
          'List model card versions for the model card with the specified name.',
        ),
      ),
      'ModelCardStatus?': type(ModelCardStatusSchema).and(
        type('unknown').describe(
          'Only list model card versions with the specified approval status.',
        ),
      ),
      'SortBy?': type(ModelCardVersionSortBySchema).and(
        type('unknown').describe(
          'Sort listed model card versions by version. Sorts by version by default.',
        ),
      ),
      'SortOrder?': type(ModelCardSortOrderSchema).and(
        type('unknown').describe('Sort model card versions by ascending or descending order.'),
      ),
    }),
  )
  .output(ListModelCardVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
