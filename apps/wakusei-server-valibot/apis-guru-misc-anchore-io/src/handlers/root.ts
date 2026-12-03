import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Simple status check',
    successDescription: "Version check response, returns the api version prefix (e.g. 'v1')",
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
