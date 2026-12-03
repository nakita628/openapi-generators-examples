import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListServicePipelineProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    description: 'List provisioned resources for a service and pipeline with details.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      serviceName: z.intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: "The name of the service whose pipeline's provisioned resources you want.",
          }),
      ),
    }),
  )
  .output(ListServicePipelineProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
