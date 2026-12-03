import { os } from '@orpc/server'
import * as z from 'zod'
import { GetStreamKeyResponseSchema } from '../components'

export const postGetStreamKey = os
  .route({
    method: 'POST',
    path: '/GetStreamKey',
    description: 'Gets stream-key information for a specified ARN.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'ARN for the stream key to be retrieved.' }),
    }),
  )
  .output(GetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
