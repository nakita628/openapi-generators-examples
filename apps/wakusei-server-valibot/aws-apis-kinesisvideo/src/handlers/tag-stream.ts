import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
          ),
        ),
      ),
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the stream that you want to add the tag or tags to.'),
        ),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        ),
      ),
    }),
  )
  .output(TagStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
