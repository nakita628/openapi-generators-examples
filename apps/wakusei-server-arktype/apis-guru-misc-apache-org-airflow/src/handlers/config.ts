import { os } from '@orpc/server'
import { ConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Config'],
    summary: 'Get current configuration',
    successDescription: 'Success.',
  })
  .output(ConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
