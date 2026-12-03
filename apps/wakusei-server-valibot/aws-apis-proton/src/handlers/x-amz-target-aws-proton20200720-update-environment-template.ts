import { os } from '@orpc/server'
import {
  UpdateEnvironmentTemplateInputSchema,
  UpdateEnvironmentTemplateOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
    description: 'Update an environment template.',
    successDescription: 'Success',
  })
  .input(UpdateEnvironmentTemplateInputSchema)
  .output(UpdateEnvironmentTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
