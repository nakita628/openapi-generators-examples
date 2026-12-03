import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFaviconIco = os
  .route({
    method: 'GET',
    path: '/favicon.ico',
    summary: 'Favico',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
