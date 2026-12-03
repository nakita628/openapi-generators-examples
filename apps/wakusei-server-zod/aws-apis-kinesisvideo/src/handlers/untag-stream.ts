import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagStreamOutputSchema } from '../components'

export const postUntagStream = os
  .route({
    method: 'POST',
    path: '/untagStream',
    description:
      "<p>Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.</p> <p>In the request, you must provide the <code>StreamName</code> or <code>StreamARN</code>.</p>",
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
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
        })
        .exactOptional(),
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream that you want to remove tags from.' })
        .exactOptional(),
      TagKeyList: z
        .array(TagKeySchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of the keys of the tags that you want to remove.' }),
    }),
  )
  .output(UntagStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
