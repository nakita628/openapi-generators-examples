import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServerConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Miscellaneous'],
    description: 'returns general server config.',
    successDescription: 'A server config object',
  })
  .output(type({ 'data?': ServerConfigSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
