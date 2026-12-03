import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServerConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Miscellaneous'],
    description: 'returns general server config.',
    successDescription: 'A server config object',
  })
  .output(v.partial(v.object({ data: ServerConfigSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
