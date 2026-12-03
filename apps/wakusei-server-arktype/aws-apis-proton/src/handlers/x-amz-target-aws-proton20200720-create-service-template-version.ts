import { os } from '@orpc/server'
import {
  CreateServiceTemplateVersionInputSchema,
  CreateServiceTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720CreateServiceTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion',
    description:
      "Create a new major or minor version of a service template. A major version of a service template is a version that <i>isn't</i> backward compatible. A minor version of a service template is a version that's backward compatible within its major version.",
    successDescription: 'Success',
  })
  .input(CreateServiceTemplateVersionInputSchema)
  .output(CreateServiceTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
