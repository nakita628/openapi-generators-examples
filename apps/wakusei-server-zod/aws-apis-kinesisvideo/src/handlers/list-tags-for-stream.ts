import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForStreamOutputSchema } from '../components'

export const postListTagsForStream = os
  .route({
    method: 'POST',
    path: '/listTagsForStream',
    description:
      '<p>Returns a list of tags associated with the specified stream.</p> <p>In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p>',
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
            'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
        })
        .exactOptional(),
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream that you want to list tags for.' })
        .exactOptional(),
    }),
  )
  .output(ListTagsForStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
