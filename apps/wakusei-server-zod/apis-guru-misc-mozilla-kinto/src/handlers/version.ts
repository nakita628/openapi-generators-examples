import { os } from '@orpc/server'
import * as z from 'zod'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/__version__',
    tags: ['Utilities'],
    successDescription: 'Return the running Instance version information.',
  })
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
