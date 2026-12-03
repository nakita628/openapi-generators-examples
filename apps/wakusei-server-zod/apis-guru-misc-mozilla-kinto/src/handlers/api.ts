import { os } from '@orpc/server'
import * as z from 'zod'

export const getApi = os
  .route({
    method: 'GET',
    path: '/__api__',
    tags: ['Utilities'],
    successDescription: 'Return an OpenAPI description of the running instance.',
  })
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
