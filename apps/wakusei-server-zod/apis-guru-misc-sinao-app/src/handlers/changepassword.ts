import { os } from '@orpc/server'
import * as z from 'zod'

export const postChangepassword = os
  .route({
    method: 'POST',
    path: '/changepassword',
    tags: ['hidden'],
    summary: 'Change password',
    description: 'Change password by email forgotten_password_token',
    successDescription: 'Successful Operation',
  })
  .input(z.object({ forgotten_password_token: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
