import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMinKeepAliveVersion = os
  .route({
    method: 'GET',
    path: '/min_keep_alive_version',
    tags: ['setting'],
    summary: 'get minimum worker versions required to stay alive',
    successDescription: 'minimum keep-alive versions for workers and agents',
  })
  .output(
    type({
      worker: type('string').describe('minimum version for normal workers'),
      agent: type('string').describe('minimum version for agent workers'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
