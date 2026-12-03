import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPinsList = os
  .route({
    method: 'GET',
    path: '/pins.list',
    tags: ['pins'],
    description: 'Lists items pinned to a channel.',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), channel: type('string') }))
  .output(type('unknown').describe('Schema for successful response from pins.list method'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
