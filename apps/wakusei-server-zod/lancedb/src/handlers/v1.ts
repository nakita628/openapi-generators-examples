import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1Table = os
  .route({
    method: 'GET',
    path: '/v1/table/',
    tags: ['Tables'],
    summary: 'List Tables',
    description: 'List tables, optionally, with pagination.',
    successDescription: 'Successfully returned a list of tables in the DB',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      tables: z.array(z.string()).exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameCreate = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/create/',
    tags: ['Tables'],
    summary: 'Create a new table',
    description: 'Create a new table',
    successDescription: 'Table successfully created',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameQuery = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/query/',
    tags: ['Data'],
    summary: 'Vector Query',
    description: 'Vector Query',
    successDescription: 'top k results if query is successfully executed',
  })
  .input(
    z.object({
      name: z.string(),
      vector: z.any().meta({ description: 'The targeted vector to search for. Required.\n' }),
      vector_column: z
        .string()
        .meta({
          description:
            'The column to query, it can be inferred from the schema if there is only one vector column.\n',
        })
        .exactOptional(),
      prefilter: z
        .boolean()
        .meta({ description: 'Whether to prefilter the data. Optional.\n' })
        .exactOptional(),
      k: z
        .int()
        .meta({ description: 'The number of search results to return. Default is 10.\n' })
        .exactOptional(),
      distance_type: z
        .string()
        .meta({
          description:
            'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
        })
        .exactOptional(),
      bypass_vector_index: z
        .boolean()
        .meta({ description: 'Whether to bypass vector index. Optional.\n' })
        .exactOptional(),
      filter: z
        .string()
        .meta({ description: 'A filter expression that specifies the rows to query. Optional.\n' })
        .exactOptional(),
      columns: z
        .array(z.string())
        .meta({ description: 'The columns to return. Optional.\n' })
        .exactOptional(),
      nprobe: z
        .int()
        .meta({ description: 'The number of probes to use for search. Optional.\n' })
        .exactOptional(),
      refine_factor: z
        .int()
        .meta({ description: 'The refine factor to use for search. Optional.\n' })
        .exactOptional(),
      fast_search: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to use fast search. Optional.\n' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      results: z
        .array(
          z.object({
            id: z.int().exactOptional(),
            selected_col_1_to_return: z.any().exactOptional(),
            selected_col_n_to_return: z.any().exactOptional(),
            _distance: z.any().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameInsert = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/insert/',
    tags: ['Data'],
    summary: 'Insert new data.',
    description: 'Insert new data to the Table.',
    successDescription: 'Insert successful',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameMergeInsert = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/merge_insert/',
    tags: ['Data'],
    summary: 'Merge Insert',
    description:
      'Create a "merge insert" operation This operation can add rows, update rows, and remove rows all in a single transaction. See python method `lancedb.table.Table.merge_insert` for examples.',
    successDescription: 'Merge Insert successful',
  })
  .input(
    z.object({
      name: z.string(),
      on: z.string(),
      when_matched_update_all: z.stringbool().exactOptional(),
      when_matched_update_all_filt: z.string().exactOptional(),
      when_not_matched_insert_all: z.stringbool().exactOptional(),
      when_not_matched_by_source_delete: z.stringbool().exactOptional(),
      when_not_matched_by_source_delete_filt: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameDelete = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/delete/',
    tags: ['Data'],
    summary: 'Delete rows from a table',
    description: 'Delete rows from a table.',
    successDescription: 'Delete successful',
  })
  .input(
    z.object({
      name: z.string(),
      predicate: z
        .string()
        .meta({ description: 'A filter expression that specifies the rows to delete.\n' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameDrop = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/drop/',
    tags: ['Tables'],
    summary: 'Drop a table',
    description: 'Drop a table',
    successDescription: 'Drop successful',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameDescribe = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/describe/',
    tags: ['Tables'],
    summary: 'Describe a table',
    description: 'Describe a table and return Table Information.',
    successDescription: 'Table information',
  })
  .input(z.object({ name: z.string() }))
  .output(
    z.object({
      table: z.string().exactOptional(),
      version: z.int().exactOptional(),
      schema: z.string().exactOptional(),
      stats: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameIndexList = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/index/list/',
    tags: ['Tables'],
    summary: 'List indexes of a table',
    description: 'List indexes of a table',
    successDescription: 'Available list of indexes on the table.',
  })
  .input(z.object({ name: z.string() }))
  .output(
    z.object({
      indexes: z
        .array(
          z.object({
            columns: z.array(z.string()).exactOptional(),
            index_name: z.string().exactOptional(),
            index_uuid: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameCreateIndex = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/create_index/',
    tags: ['Tables'],
    summary: 'Create vector index on a Table',
    description: 'Create vector index on a Table',
    successDescription: 'Index successfully created',
  })
  .input(
    z.object({
      name: z.string(),
      column: z.string().exactOptional(),
      replace: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
        })
        .exactOptional(),
      metric_type: z
        .string()
        .meta({
          description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
        })
        .exactOptional(),
      index_type: z.string().exactOptional(),
      custom_stop_words: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameCreateScalarIndex = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/create_scalar_index/',
    tags: ['Tables'],
    summary: 'Create a scalar index on a table',
    description: 'Create a scalar index on a table',
    successDescription: 'Scalar Index successfully created',
  })
  .input(
    z.object({
      name: z.string(),
      column: z.string().exactOptional(),
      index_type: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TableNameIndexIndexNameDrop = os
  .route({
    method: 'POST',
    path: '/v1/table/{name}/index/{index_name}/drop/',
    tags: ['Tables'],
    summary: 'Drop an index from the table',
    description: 'Drop an index from the table',
    successDescription: 'Index successfully dropped',
  })
  .input(z.object({ name: z.string(), index_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
