import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAnyOfWithType = os
  .route({
    method: 'POST',
    path: '/any-of-with-type',
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    successStatus: 204,
    successDescription: 'Provides no response body',
  })
  .input(type({ 'event?': 'string | string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
