import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema, BackupDataSchema, DumpDataScopesSchema } from '../components'

export const getDumpdata = os
  .route({
    method: 'GET',
    path: '/dumpdata',
    tags: ['maintenance'],
    summary: 'Dump data',
    description:
      'Backups data as data provider independent JSON. The backup can be saved in a local file on the server, to avoid exposing sensitive data over the network, or returned as response body. The output of dumpdata can be used as input for loaddata',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      'output-file': z.string().exactOptional(),
      'output-data': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      indent: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      scopes: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DumpDataScopesSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.xor([ApiResponseSchema, BackupDataSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
