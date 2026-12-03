import { os } from '@orpc/server'
import { GetServiceInstanceInputSchema, GetServiceInstanceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetServiceInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceInstance',
    description:
      'Get detailed data for a service instance. A service instance is an instantiation of service template and it runs in a specific environment.',
    successDescription: 'Success',
  })
  .input(GetServiceInstanceInputSchema)
  .output(GetServiceInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
