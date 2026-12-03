import { os } from '@orpc/server'
import {
  DescribeCompilationJobRequestSchema,
  DescribeCompilationJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeCompilationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
    description:
      '<p>Returns information about a model compilation job.</p> <p>To create a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html">CreateCompilationJob</a>. To get information about multiple model compilation jobs, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListCompilationJobs.html">ListCompilationJobs</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeCompilationJobRequestSchema)
  .output(DescribeCompilationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
