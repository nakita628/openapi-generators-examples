import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeImageGenerationConfigurationOutputSchema } from '../components'

export const postDescribeImageGenerationConfiguration = os
  .route({
    method: 'POST',
    path: '/describeImageGenerationConfiguration',
    description:
      'Gets the <code>ImageGenerationConfiguration</code> for a given Kinesis video stream.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeImageGenerationConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
