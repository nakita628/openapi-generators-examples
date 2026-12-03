import { os } from '@orpc/server'
import * as z from 'zod'
import { ListStreamKeysResponseSchema } from '../components'

export const postListStreamKeys = os
  .route({
    method: 'POST',
    path: '/ListStreamKeys',
    description: 'Gets summary information about stream keys for the specified channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      channelArn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'Channel ARN used to filter the list.' }),
    }),
  )
  .output(ListStreamKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
