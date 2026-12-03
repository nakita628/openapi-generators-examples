import { os } from '@orpc/server'
import * as z from 'zod'
import { ServerConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Miscellaneous'],
    description: 'returns general server config.',
    successDescription: 'A server config object',
  })
  .output(z.object({ data: ServerConfigSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
