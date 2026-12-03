import { os } from '@orpc/server'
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

export const postXAmzTargetSageMakerListCompilationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListCompilationJobs',
    description:
      '<p>Lists model compilation jobs that satisfy various filters.</p> <p>To create a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html">CreateCompilationJob</a>. To get information about a particular model compilation job you have created, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeCompilationJob.html">DescribeCompilationJob</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the model compilation jobs that were created after a specified time. ',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the model compilation jobs that were created before a specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the model compilation jobs that were modified after a specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the model compilation jobs that were modified before a specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the model compilation jobs whose name contains a specified string.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          CompilationJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListCompilationJobsSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field by which to sort results. The default is <code>CreationTime</code>.',
            ),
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
    }),
  )
  .output(ListCompilationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
