import { os } from '@orpc/server'
import { LoginRequestSchema, LoginResponseSchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    summary: 'Login Request',
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
    successDescription:
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  })
  .input(LoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
