import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImportErrorCollectionSchema, ImportErrorSchema } from '../components'

export const getImportErrors = os
  .route({
    method: 'GET',
    path: '/importErrors',
    tags: ['ImportError'],
    summary: 'List import errors',
    successDescription: 'Success.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
    }),
  )
  .output(ImportErrorCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportErrorsImportErrorId = os
  .route({
    method: 'GET',
    path: '/importErrors/{import_error_id}',
    tags: ['ImportError'],
    summary: 'Get an import error',
    successDescription: 'Success.',
  })
  .input(
    type({
      import_error_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ImportErrorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
