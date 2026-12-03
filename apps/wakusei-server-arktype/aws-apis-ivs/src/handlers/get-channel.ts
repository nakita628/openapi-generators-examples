import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which the configuration is to be retrieved.'),
    }),
  )
  .output(GetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
