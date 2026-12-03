import { os } from '@orpc/server'
import * as z from 'zod'
import { ListStreamSessionsResponseSchema } from '../components'

export const postListStreamSessions = os
  .route({
    method: 'POST',
    path: '/ListStreamSessions',
    description:
      'Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed.',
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
  .output(ListStreamSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
