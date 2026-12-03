import { os } from '@orpc/server'
import { CreateAutoMLJobRequestSchema, CreateAutoMLJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateAutoMLJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateAutoMLJob',
    description:
      '<p>Creates an Autopilot job.</p> <p>Find the best-performing model after you run an Autopilot job by calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeAutoMLJob.html">DescribeAutoMLJob</a>.</p> <p>For information about how to use Autopilot, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-automate-model-development.html">Automate Model Development with Amazon SageMaker Autopilot</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateAutoMLJobRequestSchema)
  .output(CreateAutoMLJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
