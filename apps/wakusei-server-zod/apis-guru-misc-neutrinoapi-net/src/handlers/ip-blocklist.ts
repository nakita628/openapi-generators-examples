import { os } from '@orpc/server'
import * as z from 'zod'
import { IPBlocklistResponseSchema } from '../components'

export const getIpBlocklist = os
  .route({
    method: 'GET',
    path: '/ip-blocklist',
    tags: ['Security and Networking'],
    summary: 'IP Blocklist',
    description: 'The IP Blocklist API will detect potentially malicious or dangerous IP addresses',
  })
  .input(z.object({ ip: z.string(), 'vpn-lookup': z.stringbool().default(false).exactOptional() }))
  .output(IPBlocklistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
