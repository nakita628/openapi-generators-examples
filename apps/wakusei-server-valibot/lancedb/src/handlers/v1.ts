import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ tables: v.array(v.string()), page_token: v.string() })))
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
  .input(v.object({ name: v.string() }))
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
    v.object({
      name: v.string(),
      vector: v.pipe(v.any(), v.description('The targeted vector to search for. Required.\n')),
      vector_column: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The column to query, it can be inferred from the schema if there is only one vector column.\n',
          ),
        ),
      ),
      prefilter: v.optional(
        v.pipe(v.boolean(), v.description('Whether to prefilter the data. Optional.\n')),
      ),
      k: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of search results to return. Default is 10.\n'),
        ),
      ),
      distance_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
          ),
        ),
      ),
      bypass_vector_index: v.optional(
        v.pipe(v.boolean(), v.description('Whether to bypass vector index. Optional.\n')),
      ),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description('A filter expression that specifies the rows to query. Optional.\n'),
        ),
      ),
      columns: v.optional(
        v.pipe(v.array(v.string()), v.description('The columns to return. Optional.\n')),
      ),
      nprobe: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of probes to use for search. Optional.\n'),
        ),
      ),
      refine_factor: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The refine factor to use for search. Optional.\n'),
        ),
      ),
      fast_search: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to use fast search. Optional.\n'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              selected_col_1_to_return: v.any(),
              selected_col_n_to_return: v.any(),
              _distance: v.any(),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ name: v.string() }))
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
    v.object({
      name: v.string(),
      on: v.string(),
      when_matched_update_all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      when_matched_update_all_filt: v.optional(v.string()),
      when_not_matched_insert_all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      when_not_matched_by_source_delete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      when_not_matched_by_source_delete_filt: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      predicate: v.optional(
        v.pipe(
          v.string(),
          v.description('A filter expression that specifies the rows to delete.\n'),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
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
  .input(v.object({ name: v.string() }))
  .output(
    v.partial(
      v.object({
        table: v.string(),
        version: v.pipe(v.number(), v.integer()),
        schema: v.string(),
        stats: v.object({}),
      }),
    ),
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
  .input(v.object({ name: v.string() }))
  .output(
    v.partial(
      v.object({
        indexes: v.array(
          v.partial(
            v.object({
              columns: v.array(v.string()),
              index_name: v.string(),
              index_uuid: v.string(),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      name: v.string(),
      column: v.optional(v.string()),
      replace: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
          ),
        ),
      ),
      metric_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The metric type to use for the index. l2, Cosine, Dot are supported.\n'),
        ),
      ),
      index_type: v.optional(v.string()),
      custom_stop_words: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
          ),
        ),
      ),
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
    v.object({
      name: v.string(),
      column: v.optional(v.string()),
      index_type: v.optional(v.string()),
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
  .input(v.object({ name: v.string(), index_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
