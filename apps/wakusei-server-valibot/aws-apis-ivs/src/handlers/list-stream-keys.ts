import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStreamKeysResponseSchema } from '../components'

export const postListStreamKeys = os
  .route({
    method: 'POST',
    path: '/ListStreamKeys',
    description: 'Gets summary information about stream keys for the specified channel.',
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
  .output(ListStreamKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
