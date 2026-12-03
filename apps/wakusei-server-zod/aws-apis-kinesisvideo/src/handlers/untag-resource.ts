import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceOutputSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description:
      "Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
        }),
      TagKeyList: z
        .array(TagKeySchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of the keys of the tags that you want to remove.' }),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
