import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistincResponseSchemaSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
} from '../components'

export const getSavedQuery = os
  .route({
    method: 'GET',
    path: '/saved_query/',
    tags: ['Queries'],
    description:
      'Get a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(v.object({ q: v.optional(GetListSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        count: v.pipe(v.number(), v.description('The total record count on the backend')),
        description_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The description for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice description for the column'] }),
            ),
          }),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description("A list of item ids, useful when you don't know the column id"),
        ),
        label_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The label for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice label for the column'] }),
            ),
          }),
        ),
        list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
        list_title: v.pipe(
          v.string(),
          v.description('A title to render. Will be translated by babel'),
          v.metadata({ examples: ['List Items'] }),
        ),
        order_columns: v.pipe(
          v.array(v.string()),
          v.description('A list of allowed columns to sort'),
        ),
        result: v.pipe(
          v.array(SavedQueryRestApiGetListSchema),
          v.description('The result from the get list query'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSavedQuery = os
  .route({
    method: 'POST',
    path: '/saved_query/',
    tags: ['Queries'],
    description: 'Create a saved query',
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(SavedQueryRestApiPostSchema)
  .output(v.partial(v.object({ id: v.string(), result: SavedQueryRestApiPostSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSavedQuery = os
  .route({
    method: 'DELETE',
    path: '/saved_query/',
    tags: ['Queries'],
    description: 'Deletes multiple saved queries in a bulk operation.',
    successDescription: 'Saved queries bulk delete',
  })
  .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryInfo = os
  .route({
    method: 'GET',
    path: '/saved_query/_info',
    tags: ['Queries'],
    description: 'Get metadata information about this API resource',
    successDescription: 'Item from Model',
  })
  .input(v.object({ q: v.optional(GetInfoSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        add_columns: v.object({}),
        edit_columns: v.object({}),
        filters: v.partial(
          v.object({
            column_name: v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The filter name. Will be translated by babel'),
                  ),
                  operator: v.pipe(
                    v.string(),
                    v.description('The filter operation key to use on list filters'),
                  ),
                }),
              ),
            ),
          }),
        ),
        permissions: v.pipe(
          v.array(v.string()),
          v.description('The user permissions for this API resource'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/saved_query/distinct/{column_name}',
    tags: ['Queries'],
    successDescription: 'Distinct field data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
  .output(DistincResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryExport = os
  .route({
    method: 'GET',
    path: '/saved_query/export/',
    tags: ['Queries'],
    description: 'Exports multiple saved queries and downloads them as YAML files',
    successDescription: 'A zip file with saved query(ies) and database(s) as YAML',
  })
  .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSavedQueryImport = os
  .route({
    method: 'POST',
    path: '/saved_query/import/',
    tags: ['Queries'],
    successDescription: 'Saved Query import result',
  })
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/saved_query/related/{column_name}',
    tags: ['Queries'],
    successDescription: 'Related column data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryPk = os
  .route({
    method: 'GET',
    path: '/saved_query/{pk}',
    tags: ['Queries'],
    description: 'Get a saved query',
    successDescription: 'Item from Model',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(GetItemSchemaSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        description_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The description for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice description for the column'] }),
            ),
          }),
        ),
        id: v.pipe(v.string(), v.description('The item id')),
        label_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The label for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice label for the column'] }),
            ),
          }),
        ),
        result: SavedQueryRestApiGetSchema,
        show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
        show_title: v.pipe(
          v.string(),
          v.description('A title to render. Will be translated by babel'),
          v.metadata({ examples: ['Show Item Details'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSavedQueryPk = os
  .route({
    method: 'PUT',
    path: '/saved_query/{pk}',
    tags: ['Queries'],
    description: 'Update a saved query',
    successDescription: 'Item changed',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      db_id: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      description: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
      schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
      sql: v.optional(v.nullable(v.string())),
    }),
  )
  .output(v.partial(v.object({ result: SavedQueryRestApiPutSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSavedQueryPk = os
  .route({
    method: 'DELETE',
    path: '/saved_query/{pk}',
    tags: ['Queries'],
    description: 'Delete saved query',
    successDescription: 'Item deleted',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
