import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'output-file': v.optional(v.string()),
      'output-data': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
      indent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DumpDataScopesSchema),
        ),
      ),
    }),
  )
  .output(v.union([ApiResponseSchema, BackupDataSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
