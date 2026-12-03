import { os } from '@orpc/server'
import * as v from 'valibot'
import { IPBlocklistResponseSchema } from '../components'

export const getIpBlocklist = os
  .route({
    method: 'GET',
    path: '/ip-blocklist',
    tags: ['Security and Networking'],
    summary: 'IP Blocklist',
    description: 'The IP Blocklist API will detect potentially malicious or dangerous IP addresses',
  })
  .input(
    v.object({
      ip: v.string(),
      'vpn-lookup': v.optional(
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
  .output(IPBlocklistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
