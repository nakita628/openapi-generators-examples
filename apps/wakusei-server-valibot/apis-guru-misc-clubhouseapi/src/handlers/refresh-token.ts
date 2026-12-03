import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRefreshToken = os
  .route({
    method: 'POST',
    path: '/refresh_token',
    summary: 'gets an access_token from a refresh_token.',
    successDescription: 'returns new access and refresh token',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
