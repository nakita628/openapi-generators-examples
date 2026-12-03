import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreatedAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A timestamp to filter against lineage groups created after a certain point in time.',
            }),
        )
        .exactOptional(),
      CreatedBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A timestamp to filter against lineage groups created before a certain point in time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortLineageGroupsBySchema,
          z
            .any()
            .meta({
              description:
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for the results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLineageGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
