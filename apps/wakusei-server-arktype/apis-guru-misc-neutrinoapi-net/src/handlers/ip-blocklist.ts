import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ip: type('string'),
      'vpn-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IPBlocklistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
