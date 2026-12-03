import { os } from '@orpc/server'
import * as z from 'zod'
import { HostReputationResponseSchema } from '../components'

export const getHostReputation = os
  .route({
    method: 'GET',
    path: '/host-reputation',
    tags: ['Security and Networking'],
    summary: 'Host Reputation',
    description:
      'Check the reputation of an IP address, domain name or URL against a comprehensive list of blacklists and blocklists',
  })
  .input(
    z.object({
      host: z.string(),
      'list-rating': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      zones: z.string().exactOptional(),
    }),
  )
  .output(HostReputationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
