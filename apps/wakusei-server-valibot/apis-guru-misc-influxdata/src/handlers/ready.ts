import { os } from '@orpc/server'
import { ReadySchema } from '../components'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['Ready'],
    summary: 'Get the readiness of an instance at startup',
    successDescription: 'The instance is ready',
  })
  .output(ReadySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
