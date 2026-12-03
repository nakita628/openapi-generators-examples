import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListStreamKeysResponseSchema } from '../components'

export const postListStreamKeys = os
  .route({
    method: 'POST',
    path: '/ListStreamKeys',
    description: 'Gets summary information about stream keys for the specified channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel ARN used to filter the list.'),
    }),
  )
  .output(ListStreamKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
