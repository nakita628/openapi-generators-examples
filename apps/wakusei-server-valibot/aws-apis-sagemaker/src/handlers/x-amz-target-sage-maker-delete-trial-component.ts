import { os } from '@orpc/server'
import {
  DeleteTrialComponentRequestSchema,
  DeleteTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDeleteTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
    description:
      'Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
    successDescription: 'Success',
  })
  .input(DeleteTrialComponentRequestSchema)
  .output(DeleteTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
