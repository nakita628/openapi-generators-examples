import { os } from '@orpc/server'
import * as z from 'zod'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Authentication'],
    summary: 'Login',
    description:
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    successDescription: 'Successful Operation',
  })
  .input(z.object({ email: z.email(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
