import { os } from '@orpc/server'
import { DeleteServiceTemplateInputSchema, DeleteServiceTemplateOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720DeleteServiceTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate',
    description:
      'If no other major or minor versions of the service template exist, delete the service template.',
    successDescription: 'Success',
  })
  .input(DeleteServiceTemplateInputSchema)
  .output(DeleteServiceTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
