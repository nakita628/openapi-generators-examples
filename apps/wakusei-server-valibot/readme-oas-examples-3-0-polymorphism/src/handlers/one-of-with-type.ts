import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        event: v.union([
          v.pipe(v.any(), v.description('oneof one')),
          v.pipe(v.any(), v.description('oneof two')),
        ]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
