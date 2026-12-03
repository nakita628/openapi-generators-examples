import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      event: z
        .xor([
          z.any().meta({ description: 'oneof one' }),
          z.any().meta({ description: 'oneof two' }),
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
