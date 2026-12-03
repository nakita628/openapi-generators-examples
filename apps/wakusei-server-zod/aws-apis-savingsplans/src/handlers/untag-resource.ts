import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description: 'Removes the specified tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        )
        .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      tagKeys: z.array(TagKeySchema).meta({ description: 'The tag keys.' }),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
