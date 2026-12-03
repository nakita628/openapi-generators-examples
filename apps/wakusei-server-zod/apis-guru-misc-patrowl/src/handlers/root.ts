import { os } from '@orpc/server'
import { ApiResponseSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['patrowl-engine'],
    summary: 'Index page',
    description: 'Return index page',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
