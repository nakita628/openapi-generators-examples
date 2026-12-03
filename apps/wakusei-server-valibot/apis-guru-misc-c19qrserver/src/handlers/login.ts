import { os } from '@orpc/server'
import * as v from 'valibot'
import { LoginResponseSchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Authentication'],
    summary: 'Log in to get an API token',
    description: 'Submit your email and password to get an API token',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
        source: v.picklist(['iOS', 'android', 'web']),
      }),
    ),
  )
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
