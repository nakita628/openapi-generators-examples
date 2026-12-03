import { os } from '@orpc/server'

export const getSpeakers = os
  .route({ method: 'GET', path: '/speakers', successDescription: 'List of speakers' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpeakers = os
  .route({
    method: 'POST',
    path: '/speakers',
    description: 'Use a `application/x-www-urlencoded-form` to send speaker related information',
    successStatus: 201,
    successDescription: 'Acknowledge creation of a new speaker resource',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpeakers = os
  .route({
    method: 'DELETE',
    path: '/speakers',
    successStatus: 204,
    successDescription: 'Acknowledge successful deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
