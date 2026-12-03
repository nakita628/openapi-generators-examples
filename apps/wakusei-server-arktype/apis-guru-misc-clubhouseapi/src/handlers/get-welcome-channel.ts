import { os } from '@orpc/server'

export const getGetWelcomeChannel = os
  .route({
    method: 'GET',
    path: '/get_welcome_channel',
    summary: 'called during signup',
    successDescription: 'empty???',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
