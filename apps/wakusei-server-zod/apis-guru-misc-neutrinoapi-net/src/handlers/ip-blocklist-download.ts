import { os } from '@orpc/server'
import * as z from 'zod'

export const getIpBlocklistDownload = os
  .route({
    method: 'GET',
    path: '/ip-blocklist-download',
    tags: ['Security and Networking'],
    summary: 'IP Blocklist Download',
    description: 'This API is a direct feed to our IP blocklist data',
  })
  .input(
    z.object({
      format: z.string().default('csv').exactOptional(),
      'include-vpn': z.stringbool().default(false).exactOptional(),
      cidr: z.stringbool().default(false).exactOptional(),
      ip6: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
