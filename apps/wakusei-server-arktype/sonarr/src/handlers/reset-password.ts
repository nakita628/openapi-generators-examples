import { os } from '@orpc/server'

export const postResetPasswordRequest = os
  .route({
    method: 'POST',
    path: '/reset-password/request',
    tags: ['Authentication'],
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResetPassword = os
  .route({ method: 'POST', path: '/reset-password', tags: ['Authentication'], successStatus: 201 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
