import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDaemonsDaemonToken = os
  .route({
    method: 'GET',
    path: '/daemons/{daemon}/token',
    tags: ['daemon'],
    summary: 'Get a token for opening a daemon connection',
    successDescription: 'Successful get operation',
  })
  .input(type({ daemon: type('string') }))
  .output(type({ token: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
