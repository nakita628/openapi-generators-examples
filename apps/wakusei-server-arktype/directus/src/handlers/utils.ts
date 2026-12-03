import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      collection: type('string'),
      'item?': type('number').describe('Primary key of item to move'),
      'to?': type('number').describe('Primary key of item where to move the current item to'),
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
    type({
      'mode?': type("'add' | 'merge'"),
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dangerouslyAllowDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      'data?': type({
        'applied?': type('boolean').describe(
          'Whether the changes were committed. `false` for a dry run.',
        ),
        'mode?': "'add' | 'merge'",
        'collections?': type({
          '[string]': type({
            'existing?': type('string[]').describe(
              'Primary keys of pre-existing records that were matched and updated.',
            ),
            'new?': type('string[]').describe('Primary keys of newly created records.'),
            'deleted?': type('string[]').describe(
              'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
            ),
            'mapped?': type({}).describe(
              'Provided primary key -> new primary key, for records whose key was remapped.',
            ),
          }),
        }).describe('Per-collection summary of the changes made.'),
      }),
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
  .input(
    type({
      collection: type('string'),
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      collection: type('string'),
      format: type("'csv' | 'csv_utf8' | 'xml' | 'json' | 'yaml'").describe(
        'What file format to save the export to.',
      ),
      query: QuerySchema,
      'file?': FilesSchema.describe('Optional file metadata to apply to the created file.'),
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
    type({
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
