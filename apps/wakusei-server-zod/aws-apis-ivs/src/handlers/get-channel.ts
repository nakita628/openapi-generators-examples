import { os } from '@orpc/server'
import * as z from 'zod'
import { GetChannelResponseSchema } from '../components'

export const postGetChannel = os
  .route({
    method: 'POST',
    path: '/GetChannel',
    description:
      'Gets the channel configuration for the specified channel ARN. See also <a>BatchGetChannel</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({
          description: 'ARN of the channel for which the configuration is to be retrieved.',
        }),
    }),
  )
  .output(GetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
