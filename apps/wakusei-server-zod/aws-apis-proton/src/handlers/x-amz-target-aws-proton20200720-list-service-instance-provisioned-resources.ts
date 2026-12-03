import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      serviceInstanceName: z.intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the service instance whose provisioned resources you want.',
          }),
      ),
      serviceName: z.intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service that <code>serviceInstanceName</code> is associated to.',
          }),
      ),
    }),
  )
  .output(ListServiceInstanceProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
