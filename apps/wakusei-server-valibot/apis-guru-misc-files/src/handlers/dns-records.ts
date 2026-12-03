import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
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
      ),
    }),
  )
  .output(v.array(DnsRecordEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
