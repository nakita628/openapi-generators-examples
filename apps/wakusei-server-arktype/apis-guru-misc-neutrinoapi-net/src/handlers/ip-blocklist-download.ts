import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIpBlocklistDownload = os
  .route({
    method: 'GET',
    path: '/ip-blocklist-download',
    tags: ['Security and Networking'],
    summary: 'IP Blocklist Download',
    description: 'This API is a direct feed to our IP blocklist data',
  })
  .input(
    type({
      'format?': type('string'),
      'include-vpn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cidr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip6?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
