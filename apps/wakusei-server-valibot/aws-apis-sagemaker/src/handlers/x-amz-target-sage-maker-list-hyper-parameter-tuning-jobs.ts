import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  ListHyperParameterTuningJobsResponseSchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListHyperParameterTuningJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    description:
      'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html">HyperParameterTuningJobSummary</a> objects that describe the hyperparameter tuning jobs launched in your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          HyperParameterTuningJobSortByOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The field to sort results by. The default is <code>Name</code>.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only tuning jobs that were created after the specified time.',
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
              'A filter that returns only tuning jobs that were created before the specified time.',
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
              'A filter that returns only tuning jobs that were modified after the specified time.',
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
              'A filter that returns only tuning jobs that were modified before the specified time.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          HyperParameterTuningJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only tuning jobs with the specified status.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListHyperParameterTuningJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
