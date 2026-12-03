import { os } from '@orpc/server'

export const postLogout = os
  .route({
    method: 'POST',
    path: '/logout',
    tags: ['Authentication'],
    summary: 'Log out',
    description: 'Log out by deleting your token off the server.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
