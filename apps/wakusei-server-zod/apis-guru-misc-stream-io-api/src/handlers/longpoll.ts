import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectRequestSchema } from '../components'

export const getLongpoll = os
  .route({
    method: 'GET',
    path: '/longpoll',
    tags: ['Users'],
    summary: 'Long Poll (Transport)',
    description: 'WebSocket fallback transport endpoint',
  })
  .input(
    z.object({
      json: ConnectRequestSchema.exactOptional(),
      connection_id: z.string().max(36).meta({ writeOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
