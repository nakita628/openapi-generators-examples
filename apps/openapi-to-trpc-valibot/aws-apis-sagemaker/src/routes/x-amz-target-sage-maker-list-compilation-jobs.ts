import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CompilationJobStatusSchema,
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListCompilationJobsResponseSchema,
  ListCompilationJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCompilationJobsRouter = t.router({
  postXAmzTargetSageMakerListCompilationJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the model compilation jobs that were created after a specified time. ',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the model compilation jobs that were created before a specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the model compilation jobs that were modified after a specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the model compilation jobs that were modified before a specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the model compilation jobs whose name contains a specified string.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            CompilationJobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ListCompilationJobsSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field by which to sort results. The default is <code>CreationTime</code>.',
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
    .output(ListCompilationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
