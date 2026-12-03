import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceOutputSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/ListTagsForResource',
    description: 'Returns a list of tags associated with the specified signaling channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z
        .string()
        .regex(/[a-zA-Z0-9+\/=]*/)
        .min(0)
        .max(512)
        .meta({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
        })
        .exactOptional(),
      ResourceARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
        }),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
