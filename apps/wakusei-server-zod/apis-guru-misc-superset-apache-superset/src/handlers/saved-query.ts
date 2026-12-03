import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z
        .number()
        .meta({ description: 'The total record count on the backend' })
        .exactOptional(),
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      ids: z
        .array(z.string())
        .meta({ description: "A list of item ids, useful when you don't know the column id" })
        .exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      list_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['List Items'],
        })
        .exactOptional(),
      order_columns: z
        .array(z.string())
        .meta({ description: 'A list of allowed columns to sort' })
        .exactOptional(),
      result: z
        .array(SavedQueryRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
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
  .output(
    z.object({
      id: z.string().exactOptional(),
      result: SavedQueryRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSavedQuery = os
  .route({
    method: 'DELETE',
    path: '/saved_query/',
    tags: ['Queries'],
    description: 'Deletes multiple saved queries in a bulk operation.',
    successDescription: 'Saved queries bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryInfo = os
  .route({
    method: 'GET',
    path: '/saved_query/_info',
    tags: ['Queries'],
    description: 'Get metadata information about this API resource',
    successDescription: 'Item from Model',
  })
  .input(z.object({ q: GetInfoSchemaSchema.exactOptional() }))
  .output(
    z.object({
      add_columns: z.object({}).exactOptional(),
      edit_columns: z.object({}).exactOptional(),
      filters: z
        .object({
          column_name: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The filter name. Will be translated by babel' })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ description: 'The filter operation key to use on list filters' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      permissions: z
        .array(z.string())
        .meta({ description: 'The user permissions for this API resource' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/saved_query/distinct/{column_name}',
    tags: ['Queries'],
    successDescription: 'Distinct field data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSavedQueryImport = os
  .route({
    method: 'POST',
    path: '/saved_query/import/',
    tags: ['Queries'],
    successDescription: 'Saved Query import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedQueryRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/saved_query/related/{column_name}',
    tags: ['Queries'],
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetItemSchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      id: z.string().meta({ description: 'The item id' }).exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      result: SavedQueryRestApiGetSchema.exactOptional(),
      show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      show_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['Show Item Details'],
        })
        .exactOptional(),
    }),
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      db_id: z.int32().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      label: z.string().max(256).nullable().exactOptional(),
      schema: z.string().max(128).nullable().exactOptional(),
      sql: z.string().nullable().exactOptional(),
    }),
  )
  .output(z.object({ result: SavedQueryRestApiPutSchema.exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
