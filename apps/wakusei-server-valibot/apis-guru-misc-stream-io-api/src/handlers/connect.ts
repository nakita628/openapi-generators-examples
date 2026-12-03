import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnectRequestSchema } from '../components'

export const getConnect = os
  .route({
    method: 'GET',
    path: '/connect',
    tags: ['Users'],
    summary: 'Connect (WebSocket)',
    description: 'Establishes WebSocket connection for user',
  })
  .input(v.object({ json: v.optional(ConnectRequestSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
