import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      collection: v.string(),
      item: v.optional(v.pipe(v.number(), v.description('Primary key of item to move'))),
      to: v.optional(
        v.pipe(v.number(), v.description('Primary key of item where to move the current item to')),
      ),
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
    v.object({
      mode: v.optional(v.optional(v.picklist(['add', 'merge']), 'add')),
      dryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      dangerouslyAllowDelete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            applied: v.pipe(
              v.boolean(),
              v.description('Whether the changes were committed. `false` for a dry run.'),
            ),
            mode: v.picklist(['add', 'merge']),
            collections: v.pipe(
              v.record(
                v.string(),
                v.partial(
                  v.object({
                    existing: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Primary keys of pre-existing records that were matched and updated.',
                      ),
                    ),
                    new: v.pipe(
                      v.array(v.string()),
                      v.description('Primary keys of newly created records.'),
                    ),
                    deleted: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                      ),
                    ),
                    mapped: v.pipe(
                      v.object({}),
                      v.description(
                        'Provided primary key -> new primary key, for records whose key was remapped.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Per-collection summary of the changes made.'),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      collection: v.string(),
      background: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      collection: v.string(),
      format: v.pipe(
        v.picklist(['csv', 'csv_utf8', 'xml', 'json', 'yaml']),
        v.description('What file format to save the export to.'),
      ),
      query: QuerySchema,
      file: v.optional(
        v.pipe(FilesSchema, v.description('Optional file metadata to apply to the created file.')),
      ),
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
    v.object({
      length: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['1>M3+4oh.S'] })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
