import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EdgePackagingJobStatusSchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEdgePackagingJobsRouter = t.router({
  postXAmzTargetSageMakerListEdgePackagingJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Select jobs where the job was created after specified time.'),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Select jobs where the job was created before specified time.'),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Select jobs where the job was updated after specified time.'),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Select jobs where the job was updated before specified time.'),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Filter for jobs containing this name in their packaging job name.'),
            ),
          ]),
          ModelNameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Filter for jobs where the model name contains this string.'),
            ),
          ]),
          StatusEquals: v.intersect([
            EdgePackagingJobStatusSchema,
            v.pipe(v.any(), v.description('The job status to filter for.')),
          ]),
          SortBy: v.intersect([
            ListEdgePackagingJobsSortBySchema,
            v.pipe(v.any(), v.description('Use to specify what column to sort by.')),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('What direction to sort by.')),
          ]),
        }),
      ),
    )
    .output(ListEdgePackagingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
