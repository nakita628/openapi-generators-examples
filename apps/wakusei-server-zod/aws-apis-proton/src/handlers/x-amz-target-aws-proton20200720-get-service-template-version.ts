import { os } from '@orpc/server'
import {
  GetServiceTemplateVersionInputSchema,
  GetServiceTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetServiceTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion',
    description: 'Get detailed data for a major or minor version of a service template.',
    successDescription: 'Success',
  })
  .input(GetServiceTemplateVersionInputSchema)
  .output(GetServiceTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
