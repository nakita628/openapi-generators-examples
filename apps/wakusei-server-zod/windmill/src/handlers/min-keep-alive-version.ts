import { os } from '@orpc/server'
import * as z from 'zod'

export const getMinKeepAliveVersion = os
  .route({
    method: 'GET',
    path: '/min_keep_alive_version',
    tags: ['setting'],
    summary: 'get minimum worker versions required to stay alive',
    successDescription: 'minimum keep-alive versions for workers and agents',
  })
  .output(
    z.object({
      worker: z.string().meta({ description: 'minimum version for normal workers' }),
      agent: z.string().meta({ description: 'minimum version for agent workers' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
