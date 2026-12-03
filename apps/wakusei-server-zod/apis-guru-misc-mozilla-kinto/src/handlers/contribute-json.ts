import { os } from '@orpc/server'
import * as z from 'zod'

export const getContributeJson = os
  .route({
    method: 'GET',
    path: '/contribute.json',
    tags: ['Utilities'],
    successDescription: 'Return open source contributing information.',
  })
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
