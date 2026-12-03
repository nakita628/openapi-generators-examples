import { os } from '@orpc/server'
import { CreateServiceInstanceInputSchema, CreateServiceInstanceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720CreateServiceInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateServiceInstance',
    description: 'Create a service instance.',
    successDescription: 'Success',
  })
  .input(CreateServiceInstanceInputSchema)
  .output(CreateServiceInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
