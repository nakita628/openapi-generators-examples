import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'StreamName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        ),
      'StreamARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        ),
    }),
  )
  .output(DescribeImageGenerationConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
