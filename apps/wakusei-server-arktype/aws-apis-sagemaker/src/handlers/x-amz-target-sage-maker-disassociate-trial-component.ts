import { os } from '@orpc/server'
import {
  DisassociateTrialComponentRequestSchema,
  DisassociateTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDisassociateTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
    description:
      '<p>Disassociates a trial component from a trial. This doesn\'t effect other trials the component is associated with. Before you can delete a component, you must disassociate the component from all trials it is associated with. To associate a trial component with a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AssociateTrialComponent.html">AssociateTrialComponent</a> API.</p> <p>To get a list of the trials a component is associated with, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API. Specify <code>ExperimentTrialComponent</code> for the <code>Resource</code> parameter. The list appears in the response under <code>Results.TrialComponent.Parents</code>.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateTrialComponentRequestSchema)
  .output(DisassociateTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
