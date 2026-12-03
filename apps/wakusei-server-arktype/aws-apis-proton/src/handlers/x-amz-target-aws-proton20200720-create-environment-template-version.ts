import { os } from '@orpc/server'
import {
  CreateEnvironmentTemplateVersionInputSchema,
  CreateEnvironmentTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion',
    description:
      "Create a new major or minor version of an environment template. A major version of an environment template is a version that <i>isn't</i> backwards compatible. A minor version of an environment template is a version that's backwards compatible within its major version.",
    successDescription: 'Success',
  })
  .input(CreateEnvironmentTemplateVersionInputSchema)
  .output(CreateEnvironmentTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
