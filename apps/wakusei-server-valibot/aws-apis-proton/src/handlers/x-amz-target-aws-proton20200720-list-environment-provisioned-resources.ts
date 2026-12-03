import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEnvironmentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    description: 'List the provisioned resources for your environment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The environment name.')),
      ]),
    }),
  )
  .output(ListEnvironmentProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
