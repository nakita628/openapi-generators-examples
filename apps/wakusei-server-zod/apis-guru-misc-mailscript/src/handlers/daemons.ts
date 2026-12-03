import { os } from '@orpc/server'
import * as z from 'zod'

export const getDaemonsDaemonToken = os
  .route({
    method: 'GET',
    path: '/daemons/{daemon}/token',
    tags: ['daemon'],
    summary: 'Get a token for opening a daemon connection',
    successDescription: 'Successful get operation',
  })
  .input(z.object({ daemon: z.string() }))
  .output(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
