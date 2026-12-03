import { os } from '@orpc/server'
import { ApiResponseSchema } from '../components'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['patrowl-engine'],
    summary: 'Engine info page',
    description: 'Return information on engine.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
