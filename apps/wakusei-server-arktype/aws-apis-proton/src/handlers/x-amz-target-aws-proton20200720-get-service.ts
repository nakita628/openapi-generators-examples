import { os } from '@orpc/server'
import { GetServiceInputSchema, GetServiceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetService',
    description: 'Get detailed data for a service.',
    successDescription: 'Success',
  })
  .input(GetServiceInputSchema)
  .output(GetServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
