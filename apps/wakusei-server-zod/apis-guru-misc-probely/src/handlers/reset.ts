import { os } from '@orpc/server'
import * as z from 'zod'
import { UsernameSchema } from '../components'

export const postReset = os
  .route({
    method: 'POST',
    path: '/reset/',
    tags: ['Password Reset'],
    summary: 'Send reset password email',
    successDescription: 'Success',
  })
  .input(z.object({ email: UsernameSchema }))
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
