import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSendpassword = os
  .route({
    method: 'POST',
    path: '/sendpassword',
    tags: ['hidden'],
    summary: 'Password recover by email',
    description: 'Send a forgotten_password_token by email to recover password',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
