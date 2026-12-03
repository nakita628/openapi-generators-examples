import { os } from '@orpc/server'
import * as v from 'valibot'

export const getArizePhoenixVersion = os
  .route({
    method: 'GET',
    path: '/arize_phoenix_version',
    summary: 'Version',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
