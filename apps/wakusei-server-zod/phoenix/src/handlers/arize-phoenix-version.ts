import { os } from '@orpc/server'
import * as z from 'zod'

export const getArizePhoenixVersion = os
  .route({
    method: 'GET',
    path: '/arize_phoenix_version',
    summary: 'Version',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
