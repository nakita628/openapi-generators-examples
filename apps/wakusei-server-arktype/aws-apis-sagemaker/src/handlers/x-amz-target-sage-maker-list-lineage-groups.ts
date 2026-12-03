import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListLineageGroupsResponseSchema,
  SortLineageGroupsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListLineageGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListLineageGroups',
    description:
      'A list of lineage groups shared with your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A timestamp to filter against lineage groups created after a certain point in time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A timestamp to filter against lineage groups created before a certain point in time.',
        ),
      ),
      'SortBy?': type(SortLineageGroupsBySchema).and(
        type('unknown').describe(
          'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for the results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListLineageGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
