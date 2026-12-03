import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFaviconIco = os
  .route({
    method: 'GET',
    path: '/favicon.ico',
    summary: 'Favico',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
