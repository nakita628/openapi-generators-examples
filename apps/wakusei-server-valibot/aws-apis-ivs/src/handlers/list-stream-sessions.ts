import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      channelArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('Channel ARN used to filter the list.'),
      ),
    }),
  )
  .output(ListStreamSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
