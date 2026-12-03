import { os } from '@orpc/server'
import * as z from 'zod'

export const postDeleteStreamKey = os
  .route({
    method: 'POST',
    path: '/DeleteStreamKey',
    description:
      'Deletes the stream key for the specified ARN, so it can no longer be used to stream.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'ARN of the stream key to be deleted.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
