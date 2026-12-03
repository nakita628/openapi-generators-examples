import { os } from '@orpc/server'
import { ApiResponseSchema } from '../components'

export const getReloadconfig = os
  .route({
    method: 'GET',
    path: '/reloadconfig',
    tags: ['patrowl-engine'],
    summary: 'Configuration reloading page',
    description: 'Reload the configuration file.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
