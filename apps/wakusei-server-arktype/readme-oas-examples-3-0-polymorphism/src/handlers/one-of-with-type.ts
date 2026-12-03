import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOneOfWithType = os
  .route({
    method: 'POST',
    path: '/one-of-with-type',
    summary: 'One Of With Type',
    description:
      "OneOf's with a top level type parameter should not render that type outside of their options",
    successStatus: 204,
    successDescription: 'Provides no response body',
  })
  .input(
    type({
      'event?': type(type('unknown').describe('oneof one')).or(
        type('unknown').describe('oneof two'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
