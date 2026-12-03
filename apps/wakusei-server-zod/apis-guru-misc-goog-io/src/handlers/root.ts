import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'Status',
    description: 'It "status" == true then API is up, else the API is down',
    successDescription: 'Successful Response',
  })
  .output(z.object({ status: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
