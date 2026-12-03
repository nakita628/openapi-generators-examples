import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

export const getFilesList = os
  .route({
    method: 'GET',
    path: '/files.list',
    tags: ['files'],
    description: 'List for a team, in a channel, or from a user with applied filters.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
      'user?': type('string'),
      'channel?': type('string'),
      'ts_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ts_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'types?': type('string'),
      'count?': type('string'),
      'page?': type('string'),
      'show_files_hidden_by_limit?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      files: type(type(ObjsFileSchema).array())
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from files.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
