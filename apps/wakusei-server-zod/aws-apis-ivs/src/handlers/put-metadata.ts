import { os } from '@orpc/server'
import * as z from 'zod'

export const postPutMetadata = os
  .route({
    method: 'POST',
    path: '/PutMetadata',
    description:
      'Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/metadata.html">Embedding Metadata within a Video Stream</a> in the <i>Amazon IVS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
        }),
      metadata: z
        .string()
        .min(1)
        .meta({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
