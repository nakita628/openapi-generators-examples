import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    description: 'List the infrastructure as code outputs for your environment.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      environmentName: type(ResourceNameSchema).and(
        type('unknown').describe('The environment name.'),
      ),
    }),
  )
  .output(ListEnvironmentOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
