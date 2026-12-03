import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServicePipelineOutputsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServicePipelineOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
    description: 'Get a list of service pipeline Infrastructure as Code (IaC) outputs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      serviceName: z.intersection(
        ResourceNameSchema,
        z.any().meta({ description: "The name of the service whose pipeline's outputs you want." }),
      ),
    }),
  )
  .output(ListServicePipelineOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
