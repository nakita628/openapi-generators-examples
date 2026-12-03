import { os } from '@orpc/server'
import * as z from 'zod'
import { EmailTokenSchema } from '../components'

export const postCheck = os
  .route({
    method: 'POST',
    path: '/check/',
    tags: ['Password Reset'],
    summary: 'Check validity of password reset token',
    successDescription: 'Success',
  })
  .input(z.object({ token: EmailTokenSchema }))
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
