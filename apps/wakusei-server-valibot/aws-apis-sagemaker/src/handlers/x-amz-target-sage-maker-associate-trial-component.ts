import { os } from '@orpc/server'
import {
  AssociateTrialComponentRequestSchema,
  AssociateTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerAssociateTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
    description:
      'Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
    successDescription: 'Success',
  })
  .input(AssociateTrialComponentRequestSchema)
  .output(AssociateTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
