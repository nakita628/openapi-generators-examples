import { os } from '@orpc/server'
import * as z from 'zod'
import { IPInfoResponseSchema } from '../components'

export const getIpInfo = os
  .route({
    method: 'GET',
    path: '/ip-info',
    tags: ['Geolocation'],
    summary: 'IP Info',
    description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
  })
  .input(
    z.object({ ip: z.string(), 'reverse-lookup': z.stringbool().default(false).exactOptional() }),
  )
  .output(IPInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
