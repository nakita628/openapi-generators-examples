import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDaemonsDaemonToken = os
  .route({
    method: 'GET',
    path: '/daemons/{daemon}/token',
    tags: ['daemon'],
    summary: 'Get a token for opening a daemon connection',
    successDescription: 'Successful get operation',
  })
  .input(v.object({ daemon: v.string() }))
  .output(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
