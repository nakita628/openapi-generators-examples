import { os } from '@orpc/server'
import { OBReadOffer1Schema } from '../components'

export const getOffers = os
  .route({
    method: 'GET',
    path: '/offers',
    tags: ['Offers'],
    summary: 'Get Offers',
    successDescription: 'Offers Read',
  })
  .output(OBReadOffer1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
