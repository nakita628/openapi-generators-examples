import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.partial(v.object({ event: v.union([v.string(), v.string()]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
