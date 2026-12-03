import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DnsRecordEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
