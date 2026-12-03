import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectRequestSchema } from '../components'

export const getConnect = os
  .route({
    method: 'GET',
    path: '/connect',
    tags: ['Users'],
    summary: 'Connect (WebSocket)',
    description: 'Establishes WebSocket connection for user',
  })
  .input(type({ 'json?': ConnectRequestSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
