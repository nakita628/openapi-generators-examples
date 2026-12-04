import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'output-file?': type('string'),
      'output-data?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'indent?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'scopes?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DumpDataScopesSchema).array(),
        ),
      ),
    }),
  )
  .output(type(ApiResponseSchema).or(BackupDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
