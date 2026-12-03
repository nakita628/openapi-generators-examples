import { os } from '@orpc/server'
import { type } from 'arktype'

export const postChangepassword = os
  .route({
    method: 'POST',
    path: '/changepassword',
    tags: ['hidden'],
    summary: 'Change password',
    description: 'Change password by email forgotten_password_token',
    successDescription: 'Successful Operation',
  })
  .input(type({ forgotten_password_token: type('string'), password: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
