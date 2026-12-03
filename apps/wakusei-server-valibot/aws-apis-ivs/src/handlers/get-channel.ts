import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the channel for which the configuration is to be retrieved.'),
      ),
    }),
  )
  .output(GetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
