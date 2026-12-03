import { os } from '@orpc/server'
import * as z from 'zod'

export const getFaviconIco = os
  .route({
    method: 'GET',
    path: '/favicon.ico',
    summary: 'Favico',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
