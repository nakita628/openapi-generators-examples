import { os } from '@orpc/server'
import * as v from 'valibot'

export const getServerInfo = os
  .route({
    method: 'GET',
    path: '/server/info',
    tags: ['Server'],
    summary: 'System Info',
    description: 'Perform a system status check and return the options.',
    successDescription: 'Successful request',
  })
  .output(v.partial(v.object({ data: v.object({}) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerPing = os
  .route({
    method: 'GET',
    path: '/server/ping',
    tags: ['Server'],
    summary: 'Ping',
    description: 'Ping, pong. Ping.. pong.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
