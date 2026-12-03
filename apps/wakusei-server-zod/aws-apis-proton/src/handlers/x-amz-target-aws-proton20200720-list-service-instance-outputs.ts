import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServiceInstanceOutputsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServiceInstanceOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
    description: 'Get a list service of instance Infrastructure as Code (IaC) outputs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      serviceInstanceName: z.intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the service instance whose outputs you want.' }),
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
  .output(ListServiceInstanceOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
