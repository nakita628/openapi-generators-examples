import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getFilesRemoteList = os
  .route({
    method: 'GET',
    path: '/files.remote.list',
    tags: ['files.remote', 'files'],
    description: 'Retrieve information about a remote file added to Slack',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
