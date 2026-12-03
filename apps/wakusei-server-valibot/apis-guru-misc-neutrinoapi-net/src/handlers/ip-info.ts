import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ip: v.string(),
      'reverse-lookup': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(IPInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
