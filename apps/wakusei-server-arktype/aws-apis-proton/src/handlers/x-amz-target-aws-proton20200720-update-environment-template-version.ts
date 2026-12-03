import { os } from '@orpc/server'
import {
  UpdateEnvironmentTemplateVersionInputSchema,
  UpdateEnvironmentTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
    description: 'Update a major or minor version of an environment template.',
    successDescription: 'Success',
  })
  .input(UpdateEnvironmentTemplateVersionInputSchema)
  .output(UpdateEnvironmentTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
