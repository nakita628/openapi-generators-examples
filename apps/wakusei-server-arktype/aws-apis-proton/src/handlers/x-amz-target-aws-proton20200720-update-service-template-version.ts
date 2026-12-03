import { os } from '@orpc/server'
import {
  UpdateServiceTemplateVersionInputSchema,
  UpdateServiceTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
    description: 'Update a major or minor version of a service template.',
    successDescription: 'Success',
  })
  .input(UpdateServiceTemplateVersionInputSchema)
  .output(UpdateServiceTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
