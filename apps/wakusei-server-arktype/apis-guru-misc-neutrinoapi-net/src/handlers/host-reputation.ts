import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      host: type('string'),
      'list-rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'zones?': type('string'),
    }),
  )
  .output(HostReputationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
