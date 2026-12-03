import { os } from '@orpc/server'
import { GetServiceTemplateInputSchema, GetServiceTemplateOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetServiceTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceTemplate',
    description: 'Get detailed data for a service template.',
    successDescription: 'Success',
  })
  .input(GetServiceTemplateInputSchema)
  .output(GetServiceTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
