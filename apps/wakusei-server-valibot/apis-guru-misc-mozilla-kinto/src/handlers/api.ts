import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApi = os
  .route({
    method: 'GET',
    path: '/__api__',
    tags: ['Utilities'],
    successDescription: 'Return an OpenAPI description of the running instance.',
  })
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
