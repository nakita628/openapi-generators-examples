import { os } from '@orpc/server'
import * as z from 'zod'

export const postStreams = os
  .route({
    method: 'POST',
    path: '/streams',
    description: 'subscribes a client to receive out-of-band data',
    successStatus: 201,
    successDescription: 'subscription successfully created',
  })
  .input(z.object({ callbackUrl: z.url().meta({ examples: ['https://tonys-server.com'] }) }))
  .output(
    z
      .object({
        subscriptionId: z
          .string()
          .meta({
            description: 'this unique identifier allows management of the subscription',
            examples: ['2531329f-fb09-4ef7-887e-84e648214436'],
          }),
      })
      .meta({ description: 'subscription information' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
