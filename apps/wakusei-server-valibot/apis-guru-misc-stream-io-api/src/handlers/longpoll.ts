import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      json: v.optional(ConnectRequestSchema),
      connection_id: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
