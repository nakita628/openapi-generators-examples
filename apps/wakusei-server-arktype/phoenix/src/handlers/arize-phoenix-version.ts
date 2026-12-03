import { os } from '@orpc/server'
import { type } from 'arktype'

export const getArizePhoenixVersion = os
  .route({
    method: 'GET',
    path: '/arize_phoenix_version',
    summary: 'Version',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
