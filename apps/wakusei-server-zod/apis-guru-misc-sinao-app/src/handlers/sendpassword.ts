import { os } from '@orpc/server'
import * as z from 'zod'

export const postSendpassword = os
  .route({
    method: 'POST',
    path: '/sendpassword',
    tags: ['hidden'],
    summary: 'Password recover by email',
    description: 'Send a forgotten_password_token by email to recover password',
    successDescription: 'Successful Operation',
  })
  .input(z.object({ email: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
