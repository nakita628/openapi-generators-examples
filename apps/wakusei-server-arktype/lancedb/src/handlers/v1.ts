import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_token?': type('string'),
    }),
  )
  .output(type({ 'tables?': 'string[]', 'page_token?': 'string' }))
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
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      vector: type('unknown').describe('The targeted vector to search for. Required.\n'),
      'vector_column?': type('string').describe(
        'The column to query, it can be inferred from the schema if there is only one vector column.\n',
      ),
      'prefilter?': type('boolean').describe('Whether to prefilter the data. Optional.\n'),
      'k?': type('number.integer').describe(
        'The number of search results to return. Default is 10.\n',
      ),
      'distance_type?': type('string').describe(
        'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
      ),
      'bypass_vector_index?': type('boolean').describe(
        'Whether to bypass vector index. Optional.\n',
      ),
      'filter?': type('string').describe(
        'A filter expression that specifies the rows to query. Optional.\n',
      ),
      'columns?': type('string[]').describe('The columns to return. Optional.\n'),
      'nprobe?': type('number.integer').describe(
        'The number of probes to use for search. Optional.\n',
      ),
      'refine_factor?': type('number.integer').describe(
        'The refine factor to use for search. Optional.\n',
      ),
      'fast_search?': type('boolean').describe('Whether to use fast search. Optional.\n'),
    }),
  )
  .output(
    type({
      'results?': type(
        type({
          'id?': 'number.integer',
          'selected_col_1_to_return?': 'unknown',
          'selected_col_n_to_return?': 'unknown',
          '_distance?': 'unknown',
        }),
      ).array(),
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
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      on: type('string'),
      'when_matched_update_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_matched_update_all_filt?': type('string'),
      'when_not_matched_insert_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_not_matched_by_source_delete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_not_matched_by_source_delete_filt?': type('string'),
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
    type({
      name: type('string'),
      'predicate?': type('string').describe(
        'A filter expression that specifies the rows to delete.\n',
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
  .input(type({ name: type('string') }))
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
  .input(type({ name: type('string') }))
  .output(
    type({
      'table?': 'string',
      'version?': 'number.integer',
      'schema?': 'string',
      'stats?': type({}),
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
  .input(type({ name: type('string') }))
  .output(
    type({
      'indexes?': type(
        type({ 'columns?': 'string[]', 'index_name?': 'string', 'index_uuid?': 'string' }),
      ).array(),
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
    type({
      name: type('string'),
      'column?': type('string'),
      'replace?': type('boolean').describe(
        'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
      ),
      'metric_type?': type('string').describe(
        'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
      ),
      'index_type?': type('string'),
      'custom_stop_words?': type('string[] | null').describe(
        "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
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
  .input(type({ name: type('string'), 'column?': type('string'), 'index_type?': type('string') }))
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
  .input(type({ name: type('string'), index_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
