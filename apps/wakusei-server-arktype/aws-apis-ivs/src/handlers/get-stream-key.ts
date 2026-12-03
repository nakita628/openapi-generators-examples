import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetStreamKeyResponseSchema } from '../components'

export const postGetStreamKey = os
  .route({
    method: 'POST',
    path: '/GetStreamKey',
    description: 'Gets stream-key information for a specified ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN for the stream key to be retrieved.'),
    }),
  )
  .output(GetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
