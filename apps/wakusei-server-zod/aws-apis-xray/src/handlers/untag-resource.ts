import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description:
      'Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceARN: z
        .string()
        .min(1)
        .max(1011)
        .meta({
          description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
        }),
      TagKeys: z
        .array(TagKeySchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        }),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
