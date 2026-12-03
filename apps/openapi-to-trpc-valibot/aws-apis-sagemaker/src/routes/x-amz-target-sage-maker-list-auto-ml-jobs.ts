import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutoMLJobStatusSchema,
  AutoMLNameContainsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  ListAutoMLJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAutoMLJobsRouter = t.router({
  postXAmzTargetSageMakerListAutoMLJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
          ]),
          NameContains: v.intersect([
            AutoMLNameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Request a list of jobs, using a search filter for name.'),
            ),
          ]),
          StatusEquals: v.intersect([
            AutoMLJobStatusSchema,
            v.pipe(v.any(), v.description('Request a list of jobs, using a filter for status.')),
          ]),
          SortOrder: v.intersect([
            AutoMLSortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order for the results. The default is <code>Descending</code>.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            AutoMLSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is <code>Name</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAutoMLJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
