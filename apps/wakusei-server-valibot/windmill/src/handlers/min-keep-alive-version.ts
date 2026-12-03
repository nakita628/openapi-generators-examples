import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMinKeepAliveVersion = os
  .route({
    method: 'GET',
    path: '/min_keep_alive_version',
    tags: ['setting'],
    summary: 'get minimum worker versions required to stay alive',
    successDescription: 'minimum keep-alive versions for workers and agents',
  })
  .output(
    v.object({
      worker: v.pipe(v.string(), v.description('minimum version for normal workers')),
      agent: v.pipe(v.string(), v.description('minimum version for agent workers')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
