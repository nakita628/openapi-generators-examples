import { os } from '@orpc/server'
import {
  GetEnvironmentTemplateInputSchema,
  GetEnvironmentTemplateOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate',
    description: 'Get detailed data for an environment template.',
    successDescription: 'Success',
  })
  .input(GetEnvironmentTemplateInputSchema)
  .output(GetEnvironmentTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
