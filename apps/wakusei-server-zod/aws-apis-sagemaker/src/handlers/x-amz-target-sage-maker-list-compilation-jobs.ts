import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the model compilation jobs that were created after a specified time. ',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the model compilation jobs that were created before a specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          LastModifiedTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the model compilation jobs that were modified after a specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          LastModifiedTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the model compilation jobs that were modified before a specified time.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NameContainsSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the model compilation jobs whose name contains a specified string.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          CompilationJobStatusSchema,
          z
            .any()
            .meta({
              description:
                'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ListCompilationJobsSortBySchema,
          z
            .any()
            .meta({
              description:
                'The field by which to sort results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCompilationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
