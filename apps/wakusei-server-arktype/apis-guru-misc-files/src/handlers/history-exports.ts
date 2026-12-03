import { os } from '@orpc/server'
import { type } from 'arktype'
import { HistoryExportEntitySchema } from '../components'

export const postHistoryExports = os
  .route({
    method: 'POST',
    path: '/history_exports',
    tags: ['history_exports'],
    summary: 'Create History Export',
    description: 'Create History Export',
    successStatus: 201,
    successDescription: 'The HistoryExports object.',
  })
  .output(HistoryExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryExportsId = os
  .route({
    method: 'GET',
    path: '/history_exports/{id}',
    tags: ['history_exports'],
    summary: 'Show History Export',
    description: 'Show History Export',
    successDescription: 'The HistoryExports object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(HistoryExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
