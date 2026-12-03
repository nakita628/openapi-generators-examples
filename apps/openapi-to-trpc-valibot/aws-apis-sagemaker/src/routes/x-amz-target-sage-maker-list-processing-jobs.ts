import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListProcessingJobsResponseSchema,
  ProcessingJobStatusSchema,
  SortBySchema,
  SortOrderSchema,
  StringSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListProcessingJobsRouter = t.router({
  postXAmzTargetSageMakerListProcessingJobs: t.procedure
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
                'A filter that returns only processing jobs created after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only processing jobs created after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only processing jobs modified after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only processing jobs modified before the specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            ProcessingJobStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that retrieves only processing jobs with a specific status.'),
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
        }),
      ),
    )
    .output(ListProcessingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
