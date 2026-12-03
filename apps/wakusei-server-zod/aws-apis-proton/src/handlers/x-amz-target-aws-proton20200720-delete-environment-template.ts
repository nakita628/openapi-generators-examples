import { os } from '@orpc/server'
import {
  DeleteEnvironmentTemplateInputSchema,
  DeleteEnvironmentTemplateOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate',
    description:
      'If no other major or minor versions of an environment template exist, delete the environment template.',
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentTemplateInputSchema)
  .output(DeleteEnvironmentTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
