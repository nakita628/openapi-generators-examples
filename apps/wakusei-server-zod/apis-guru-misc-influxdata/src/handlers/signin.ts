import { os } from '@orpc/server'

export const postSignin = os
  .route({
    method: 'POST',
    path: '/signin',
    summary: 'Exchange basic auth credentials for session',
    successStatus: 204,
    successDescription: 'Successfully authenticated',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
