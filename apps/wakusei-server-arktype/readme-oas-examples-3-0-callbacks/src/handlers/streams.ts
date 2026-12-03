import { os } from '@orpc/server'
import { type } from 'arktype'

export const postStreams = os
  .route({
    method: 'POST',
    path: '/streams',
    description: 'subscribes a client to receive out-of-band data',
    successStatus: 201,
    successDescription: 'subscription successfully created',
  })
  .input(type({ callbackUrl: type('string.url') }))
  .output(
    type({
      subscriptionId: type('string').describe(
        'this unique identifier allows management of the subscription',
      ),
    }).describe('subscription information'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
