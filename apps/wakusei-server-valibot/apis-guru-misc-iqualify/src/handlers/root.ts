import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['API info'],
    summary: 'List supported endpoints URLs',
    description: 'Responds with all supported endpoints URLs for v2 version.',
    successDescription: 'Supported endpoints',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
