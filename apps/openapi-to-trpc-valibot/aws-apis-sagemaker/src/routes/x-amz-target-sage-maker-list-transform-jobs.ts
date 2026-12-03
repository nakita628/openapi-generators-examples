import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTransformJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TransformJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTransformJobsRouter = t.router({
  postXAmzTargetSageMakerListTransformJobs: t.procedure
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
                'A filter that returns only transform jobs created after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only transform jobs created before the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only transform jobs modified after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only transform jobs modified before the specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the transform job name. This filter returns only transform jobs whose name contains the specified string.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            TransformJobStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that retrieves only transform jobs with a specific status.'),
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
              v.description('The sort order for results. The default is <code>Descending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListTransformJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
