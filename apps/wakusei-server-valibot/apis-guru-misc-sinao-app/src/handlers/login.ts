import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ email: v.pipe(v.string(), v.email()), password: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
