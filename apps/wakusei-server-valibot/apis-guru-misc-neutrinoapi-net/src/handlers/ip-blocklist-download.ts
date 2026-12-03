import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIpBlocklistDownload = os
  .route({
    method: 'GET',
    path: '/ip-blocklist-download',
    tags: ['Security and Networking'],
    summary: 'IP Blocklist Download',
    description: 'This API is a direct feed to our IP blocklist data',
  })
  .input(
    v.object({
      format: v.optional(v.optional(v.string(), 'csv')),
      'include-vpn': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cidr: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ip6: v.optional(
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
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
