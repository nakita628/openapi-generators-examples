import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
    description: 'List provisioned resources for a service instance with details.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      serviceInstanceName: type(ResourceNameSchema).and(
        type('unknown').describe(
          'The name of the service instance whose provisioned resources you want.',
        ),
      ),
      serviceName: type(ResourceNameSchema).and(
        type('unknown').describe(
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
        ),
      ),
    }),
  )
  .output(ListServiceInstanceProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
