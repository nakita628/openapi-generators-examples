import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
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
    v.object({
      import_error_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ImportErrorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
