import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['API info'],
    summary: 'List supported endpoints URLs',
    description: 'Responds with all supported endpoints URLs for v2 version.',
    successDescription: 'Supported endpoints',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
