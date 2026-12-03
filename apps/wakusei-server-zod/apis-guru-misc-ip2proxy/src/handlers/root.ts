import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Check if an IP address is proxy',
    successDescription: 'Get response from IP2Proxy',
  })
  .input(
    z.object({
      package: z.string().exactOptional(),
      ip: z.string(),
      format: z.enum(['json', 'xml']).exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
