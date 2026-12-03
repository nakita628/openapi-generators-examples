import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ip: type('string'),
      'reverse-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IPInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
