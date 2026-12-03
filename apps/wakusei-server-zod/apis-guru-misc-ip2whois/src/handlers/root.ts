import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Lookup WHOIS information',
    successDescription: 'Get response from IP2WHOIS',
  })
  .input(z.object({ domain: z.string(), key: z.string(), format: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
