import { os } from '@orpc/server'
import * as z from 'zod'
import { FilesSchema, QuerySchema } from '../components'

export const postUtilsSortCollection = os
  .route({
    method: 'POST',
    path: '/utils/sort/{collection}',
    tags: ['Utilities'],
    summary: 'Sort Items',
    description: 'Re-sort items in collection based on start and to value of item',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      item: z.number().meta({ description: 'Primary key of item to move' }).exactOptional(),
      to: z
        .number()
        .meta({ description: 'Primary key of item where to move the current item to' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsImport = os
  .route({
    method: 'POST',
    path: '/utils/import',
    tags: ['Utilities'],
    summary: 'Import Multiple Collections',
    description:
      'Import flat data for multiple related collections in a single request. Relations are resolved from the schema so collections are imported in dependency order and primary keys (and the foreign keys referencing them) are remapped. The payload is uploaded as a JSON file (`multipart/form-data`).',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      mode: z.enum(['add', 'merge']).default('add').exactOptional(),
      dryRun: z.stringbool().exactOptional(),
      dangerouslyAllowDelete: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          applied: z
            .boolean()
            .meta({ description: 'Whether the changes were committed. `false` for a dry run.' })
            .exactOptional(),
          mode: z.enum(['add', 'merge']).exactOptional(),
          collections: z
            .record(
              z.string(),
              z.object({
                existing: z
                  .array(z.string())
                  .meta({
                    description:
                      'Primary keys of pre-existing records that were matched and updated.',
                  })
                  .exactOptional(),
                new: z
                  .array(z.string())
                  .meta({ description: 'Primary keys of newly created records.' })
                  .exactOptional(),
                deleted: z
                  .array(z.string())
                  .meta({
                    description:
                      'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                  })
                  .exactOptional(),
                mapped: z
                  .object({})
                  .meta({
                    description:
                      'Provided primary key -> new primary key, for records whose key was remapped.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Per-collection summary of the changes made.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsImportCollection = os
  .route({
    method: 'POST',
    path: '/utils/import/{collection}',
    tags: ['Utilities'],
    summary: 'Import Items',
    description: 'Import multiple records from a JSON or CSV file into a collection.',
    successDescription:
      'Successful request (synchronous import completed, or background upload accepted)',
  })
  .input(z.object({ collection: z.string(), background: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsExportCollection = os
  .route({
    method: 'POST',
    path: '/utils/export/{collection}',
    tags: ['Utilities'],
    summary: 'Export Items',
    description: 'Export a larger data set to a file in the File Library',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      format: z
        .enum(['csv', 'csv_utf8', 'xml', 'json', 'yaml'])
        .meta({ description: 'What file format to save the export to.' }),
      query: QuerySchema,
      file: FilesSchema.meta({
        description: 'Optional file metadata to apply to the created file.',
      }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsCacheClear = os
  .route({
    method: 'POST',
    path: '/utils/cache/clear',
    tags: ['Utilities'],
    summary: 'Clear Cache',
    description: 'Resets both the data and schema cache of Directus.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUtilsRandomString = os
  .route({
    method: 'GET',
    path: '/utils/random/string',
    tags: ['Utilities'],
    summary: 'Get a Random String',
    description: 'Returns a random string of given length.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .string()
        .meta({ examples: ['1>M3+4oh.S'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
