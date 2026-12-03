import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEnvironmentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    description: 'List the provisioned resources for your environment.',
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
  .output(ListEnvironmentProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
