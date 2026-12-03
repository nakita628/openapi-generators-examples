import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreationTimeSchema,
  ListModelPackageGroupsOutputSchema,
  ModelPackageGroupSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelPackageGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
    description: 'Gets a list of the model groups in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only model groups created after the specified time.',
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only model groups created before the specified time.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the model group name. This filter returns only model groups whose name contains the specified string.',
        ),
      ),
      'SortBy?': type(ModelPackageGroupSortBySchema).and(
        type('unknown').describe(
          'The field to sort results by. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListModelPackageGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
