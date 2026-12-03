import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEnvironmentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    description: 'List the provisioned resources for your environment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      environmentName: z.intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The environment name.' }),
      ),
    }),
  )
  .output(ListEnvironmentProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
