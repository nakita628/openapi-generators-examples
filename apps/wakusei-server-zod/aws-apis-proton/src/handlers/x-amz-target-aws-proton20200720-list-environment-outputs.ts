import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    description: 'List the infrastructure as code outputs for your environment.',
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
  .output(ListEnvironmentOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
