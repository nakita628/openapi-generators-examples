import { os } from '@orpc/server'
import * as z from 'zod'

export const getPinsList = os
  .route({
    method: 'GET',
    path: '/pins.list',
    tags: ['pins'],
    description: 'Lists items pinned to a channel.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), channel: z.string() }))
  .output(z.any().meta({ description: 'Schema for successful response from pins.list method' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
