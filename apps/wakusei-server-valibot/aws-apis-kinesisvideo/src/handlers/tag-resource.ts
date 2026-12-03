import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagResourceOutputSchema, TagSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/TagResource',
    description:
      'Adds one or more tags to a signaling channel. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
        ),
      ),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
        ),
      ),
    }),
  )
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
