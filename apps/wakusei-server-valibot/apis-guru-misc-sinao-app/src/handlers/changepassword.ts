import { os } from '@orpc/server'
import * as v from 'valibot'

export const postChangepassword = os
  .route({
    method: 'POST',
    path: '/changepassword',
    tags: ['hidden'],
    summary: 'Change password',
    description: 'Change password by email forgotten_password_token',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ forgotten_password_token: v.string(), password: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
