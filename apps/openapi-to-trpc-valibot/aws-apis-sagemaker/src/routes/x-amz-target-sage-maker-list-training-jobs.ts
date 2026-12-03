import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTrainingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobStatusSchema,
  WarmPoolResourceStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrainingJobsRouter = t.router({
  postXAmzTargetSageMakerListTrainingJobs: t.procedure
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
                'A filter that returns only training jobs created after the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only training jobs created before the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only training jobs modified after the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only training jobs modified before the specified time (timestamp).',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            TrainingJobStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that retrieves only training jobs with a specific status.'),
            ),
          ]),
          SortBy: v.intersect([
            SortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field to sort results by. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
          WarmPoolStatusEquals: v.intersect([
            WarmPoolResourceStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that retrieves only training jobs with a specific warm pool status.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTrainingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
