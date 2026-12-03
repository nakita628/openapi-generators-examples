import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      host: v.string(),
      'list-rating': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      zones: v.optional(v.string()),
    }),
  )
  .output(HostReputationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
