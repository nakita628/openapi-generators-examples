import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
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
    z.object({
      import_error_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ImportErrorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
