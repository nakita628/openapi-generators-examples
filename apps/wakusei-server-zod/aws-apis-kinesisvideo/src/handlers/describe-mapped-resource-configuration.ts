import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeMappedResourceConfigurationOutputSchema } from '../components'

export const postDescribeMappedResourceConfiguration = os
  .route({
    method: 'POST',
    path: '/describeMappedResourceConfiguration',
    description:
      '<p>Returns the most current information about the stream. Either streamName or streamARN should be provided in the input.</p> <p>Returns the most current information about the stream. The <code>streamName</code> or <code>streamARN</code> should be provided in the input.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream.' })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'The Amazon Resource Name (ARN) of the stream.' })
        .exactOptional(),
    }),
  )
  .output(DescribeMappedResourceConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
