import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['global'],
    summary: 'List global resources',
    successDescription: 'Return Status OK and/or resource list',
  })
  .input(
    z.object({
      hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
      'content-type': z
        .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
        .default('application/json')
        .exactOptional(),
    }),
  )
  .output(z.object({ status: z.literal('OK').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
