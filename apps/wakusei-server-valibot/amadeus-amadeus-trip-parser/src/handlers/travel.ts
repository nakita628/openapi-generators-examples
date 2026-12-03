import { os } from '@orpc/server'

export const postTravelTripParser = os
  .route({
    method: 'POST',
    path: '/travel/trip-parser',
    tags: ['Trip'],
    summary: 'POST Trip Parser request',
    successDescription: 'Successful Reply',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
