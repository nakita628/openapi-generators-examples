import { os } from '@orpc/server'
import * as z from 'zod'

export const postRefreshToken = os
  .route({
    method: 'POST',
    path: '/refresh_token',
    summary: 'gets an access_token from a refresh_token.',
    successDescription: 'returns new access and refresh token',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
