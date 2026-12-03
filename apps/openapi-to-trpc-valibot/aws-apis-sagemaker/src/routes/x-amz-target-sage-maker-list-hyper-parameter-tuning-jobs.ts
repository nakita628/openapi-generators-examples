import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  ListHyperParameterTuningJobsResponseSchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHyperParameterTuningJobsRouter = t.router({
  postXAmzTargetSageMakerListHyperParameterTuningJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            HyperParameterTuningJobSortByOptionsSchema,
            v.pipe(
              v.any(),
              v.description('The field to sort results by. The default is <code>Name</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only tuning jobs that were created after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only tuning jobs that were created before the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only tuning jobs that were modified after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only tuning jobs that were modified before the specified time.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            HyperParameterTuningJobStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only tuning jobs with the specified status.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListHyperParameterTuningJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
