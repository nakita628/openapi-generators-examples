import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppPostLoginBodySchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Auth'],
    summary: 'Login with credentials',
    description:
      '**Access:** Public — no authentication required.\n\nAuthenticates a user with username and password. Returns a JWT token as a secure HTTP-only cookie that can be used for subsequent API requests. The JWT token can also be retrieved from the response and used as a Bearer token in the Authorization header.\n\nExample using Bearer token:\n```\ncurl -H "Authorization: Bearer <token_value>" https://frigate_ip:8971/api/profile\n```',
    successDescription: 'Successful Response',
  })
  .input(AppPostLoginBodySchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
