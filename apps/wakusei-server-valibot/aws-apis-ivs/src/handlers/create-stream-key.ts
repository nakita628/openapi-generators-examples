import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateStreamKeyResponseSchema, TagValueSchema } from '../components'

export const postCreateStreamKey = os
  .route({
    method: 'POST',
    path: '/CreateStreamKey',
    description:
      '<p>Creates a stream key, used to initiate a stream, for the specified channel ARN.</p> <p>Note that <a>CreateChannel</a> creates a stream key. If you subsequently use CreateStreamKey on the same channel, it will fail because a stream key already exists and there is a limit of 1 stream key per channel. To reset the stream key on a channel, use <a>DeleteStreamKey</a> and then CreateStreamKey.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      channelArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the channel for which to create the stream key.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ),
    }),
  )
  .output(CreateStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
