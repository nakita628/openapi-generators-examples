import { os } from '@orpc/server'
import { UpdateServiceTemplateInputSchema, UpdateServiceTemplateOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720UpdateServiceTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate',
    description: 'Update a service template.',
    successDescription: 'Success',
  })
  .input(UpdateServiceTemplateInputSchema)
  .output(UpdateServiceTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
