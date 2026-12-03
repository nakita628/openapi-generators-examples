import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPing = os
  .route({
    method: 'GET',
    path: '/ping',
    summary: 'Pong',
    description:
      'Sanity check.\nThis will let the user know that the service is operational.\nAnd this path operation will:\n* show a lifesign',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
