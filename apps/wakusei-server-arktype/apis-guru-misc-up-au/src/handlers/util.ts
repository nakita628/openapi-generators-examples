import { os } from '@orpc/server'
import { PingResponseSchema } from '../components'

export const getUtilPing = os
  .route({
    method: 'GET',
    path: '/util/ping',
    tags: ['Utility endpoints'],
    summary: 'Ping',
    description:
      'Make a basic ping request to the API. This is useful to verify that\nauthentication is functioning correctly. On authentication success an\nHTTP `200` status is returned. On failure an HTTP `401` error response\nis returned.\n',
    successDescription: 'Successful Response',
  })
  .output(PingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
