import { os } from '@orpc/server'

export const postLogout = os
  .route({
    method: 'POST',
    path: '/logout',
    tags: ['hidden'],
    summary: 'Logout',
    description: 'Log the user out (Invalidate the token)',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
