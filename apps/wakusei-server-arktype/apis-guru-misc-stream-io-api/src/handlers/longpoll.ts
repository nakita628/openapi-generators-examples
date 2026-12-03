import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'json?': ConnectRequestSchema,
      'connection_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
