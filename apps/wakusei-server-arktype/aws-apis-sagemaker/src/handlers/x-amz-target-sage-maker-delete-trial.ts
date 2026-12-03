import { os } from '@orpc/server'
import { DeleteTrialRequestSchema, DeleteTrialResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteTrial = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteTrial',
    description:
      'Deletes the specified trial. All trial components that make up the trial must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrialComponent.html">DescribeTrialComponent</a> API to get the list of trial components.',
    successDescription: 'Success',
  })
  .input(DeleteTrialRequestSchema)
  .output(DeleteTrialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
