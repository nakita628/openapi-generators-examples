import { os } from '@orpc/server'
import * as v from 'valibot'
import { UsernameSchema } from '../components'

export const postReset = os
  .route({
    method: 'POST',
    path: '/reset/',
    tags: ['Password Reset'],
    summary: 'Send reset password email',
    successDescription: 'Success',
  })
  .input(v.object({ email: UsernameSchema }))
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
