import { os } from '@orpc/server'
import {
  GetEnvironmentTemplateVersionInputSchema,
  GetEnvironmentTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
    description: 'Get detailed data for a major or minor version of an environment template.',
    successDescription: 'Success',
  })
  .input(GetEnvironmentTemplateVersionInputSchema)
  .output(GetEnvironmentTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
