import { os } from '@orpc/server'
import * as z from 'zod'
import { GetStreamResponseSchema } from '../components'

export const postGetStream = os
  .route({
    method: 'POST',
    path: '/GetStream',
    description: 'Gets information about the active (live) stream on a specified channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelArn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'Channel ARN for stream to be accessed.' }),
    }),
  )
  .output(GetStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
