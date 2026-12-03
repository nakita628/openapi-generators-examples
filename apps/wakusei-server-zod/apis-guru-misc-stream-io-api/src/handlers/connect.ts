import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectRequestSchema } from '../components'

export const getConnect = os
  .route({
    method: 'GET',
    path: '/connect',
    tags: ['Users'],
    summary: 'Connect (WebSocket)',
    description: 'Establishes WebSocket connection for user',
  })
  .input(z.object({ json: ConnectRequestSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
