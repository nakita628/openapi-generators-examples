import { os } from '@orpc/server'
import { type } from 'arktype'
import { DnsRecordEntitySchema } from '../components'

export const getDnsRecords = os
  .route({
    method: 'GET',
    path: '/dns_records',
    tags: ['dns_records'],
    summary: 'Show site DNS configuration.',
    description: 'Show site DNS configuration.',
    successDescription: 'A list of DnsRecords objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(DnsRecordEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
