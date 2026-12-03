import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['API info'],
    summary: 'List supported endpoints URLs',
    description: 'Responds with all supported endpoints URLs for v2 version.',
    successDescription: 'Supported endpoints',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
