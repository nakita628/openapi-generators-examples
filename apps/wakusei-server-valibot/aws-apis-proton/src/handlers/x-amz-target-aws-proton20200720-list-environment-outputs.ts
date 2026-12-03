import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    description: 'List the infrastructure as code outputs for your environment.',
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
  .output(ListEnvironmentOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
