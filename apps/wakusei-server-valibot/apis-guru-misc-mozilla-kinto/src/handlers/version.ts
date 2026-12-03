import { os } from '@orpc/server'
import * as v from 'valibot'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/__version__',
    tags: ['Utilities'],
    successDescription: 'Return the running Instance version information.',
  })
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
