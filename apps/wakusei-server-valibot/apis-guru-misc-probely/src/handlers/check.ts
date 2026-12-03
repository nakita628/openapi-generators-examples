import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmailTokenSchema } from '../components'

export const postCheck = os
  .route({
    method: 'POST',
    path: '/check/',
    tags: ['Password Reset'],
    summary: 'Check validity of password reset token',
    successDescription: 'Success',
  })
  .input(v.object({ token: EmailTokenSchema }))
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
