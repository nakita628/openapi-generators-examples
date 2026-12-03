import { os } from '@orpc/server'
import { Example12Schema } from '../components'

export const getOffer = os
  .route({
    method: 'GET',
    path: '/offer',
    tags: ['Device Info'],
    summary: 'Offer',
    description:
      'This gives a token which is used by the Home app to get offers. The offers themselves are not stored on the device.  \nA new token is generated for every request.',
  })
  .output(Example12Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
