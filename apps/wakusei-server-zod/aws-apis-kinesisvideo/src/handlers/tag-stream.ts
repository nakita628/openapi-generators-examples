import { os } from '@orpc/server'
import * as z from 'zod'
import { TagStreamOutputSchema, TagValueSchema } from '../components'

export const postTagStream = os
  .route({
    method: 'POST',
    path: '/tagStream',
    description:
      '<p>Adds one or more tags to a stream. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>. </p> <p>You must provide either the <code>StreamName</code> or the <code>StreamARN</code>.</p> <p>This operation requires permission for the <code>KinesisVideo:TagStream</code> action.</p> <p>A Kinesis video stream can support up to 50 tags.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
        })
        .exactOptional(),
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream that you want to add the tag or tags to.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        }),
    }),
  )
  .output(TagStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
