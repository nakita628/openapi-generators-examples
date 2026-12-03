import { os } from '@orpc/server'
import { type } from 'arktype'
import { DataExportSchema, PaginatedDataExportListSchema } from '../components'

export const getReportsExports = os
  .route({ method: 'GET', path: '/reports/exports/', tags: ['reports'] })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedDataExportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsExportsId = os
  .route({ method: 'GET', path: '/reports/exports/{id}/', tags: ['reports'] })
  .input(type({ id: type('string.uuid') }))
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsExportsId = os
  .route({
    method: 'DELETE',
    path: '/reports/exports/{id}/',
    tags: ['reports'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
