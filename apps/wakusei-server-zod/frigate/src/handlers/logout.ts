import { os } from '@orpc/server'
import * as z from 'zod'

export const getLogout = os
  .route({
    method: 'GET',
    path: '/logout',
    tags: ['Auth'],
    summary: 'Logout user',
    description:
      '**Access:** Public — no authentication required.\n\nLogs out the current user by clearing the session cookie. After logout, subsequent requests will require re-authentication.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
