import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Utilities'],
    successDescription: 'Return information about the running Instance.',
  })
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
