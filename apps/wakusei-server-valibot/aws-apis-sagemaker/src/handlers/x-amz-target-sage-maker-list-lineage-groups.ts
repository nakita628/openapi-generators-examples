import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp to filter against lineage groups created after a certain point in time.',
            ),
          ),
        ]),
      ),
      CreatedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp to filter against lineage groups created before a certain point in time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortLineageGroupsBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for the results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListLineageGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
