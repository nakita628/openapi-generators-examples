import { os } from '@orpc/server'
import { ConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    summary: 'Config',
    successDescription: 'Successful Response',
  })
  .output(ConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
