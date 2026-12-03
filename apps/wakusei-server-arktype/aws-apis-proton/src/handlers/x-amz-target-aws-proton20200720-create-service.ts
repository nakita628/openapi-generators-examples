import { os } from '@orpc/server'
import { CreateServiceInputSchema, CreateServiceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720CreateService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateService',
    description:
      'Create an Proton service. An Proton service is an instantiation of a service template and often includes several service instances and pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-services.html">Services</a> in the <i>Proton User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateServiceInputSchema)
  .output(CreateServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
