import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/ListTagsForResource',
    description:
      'Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      ResourceARN: z
        .string()
        .min(1)
        .max(1011)
        .meta({
          description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
        }),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
