import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateTableSchema, ListTablesResponseSchema, TableInfoSchema } from '../components'

export const getTables = os
  .route({
    method: 'GET',
    path: '/tables',
    tags: ['Tables'],
    summary: 'List tables',
    description:
      'Gets the list of all available tables under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The tables list was successfully retrieved.',
  })
  .input(
    v.object({
      catalog_name: v.string(),
      schema_name: v.string(),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(50),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTables = os
  .route({
    method: 'POST',
    path: '/tables',
    tags: ['Tables'],
    summary:
      'Create a table. Only external table creation is supported.\nWARNING: This API is experimental and will change in future versions.\n',
    description:
      'Creates a new external table instance.\nWARNING: This API is experimental and will change in future versions.\n',
    successDescription: 'The new external table was successfully created.',
  })
  .input(CreateTableSchema)
  .output(TableInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesFullName = os
  .route({
    method: 'GET',
    path: '/tables/{full_name}',
    tags: ['Tables'],
    summary: 'Get a table',
    description: 'Gets a table for a specific catalog and schema.\n',
    successDescription: 'The table was successfully retrieved.',
  })
  .input(
    v.object({
      full_name: v.string(),
      read_streaming_table_as_managed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      read_materialized_view_as_managed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TableInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTablesFullName = os
  .route({
    method: 'DELETE',
    path: '/tables/{full_name}',
    tags: ['Tables'],
    summary: 'Delete a table',
    description: 'Deletes a table from the specified parent catalog and schema.\n',
    successDescription: 'The table was successfully deleted.',
  })
  .input(v.object({ full_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTablesFullName = os
  .route({
    method: 'PATCH',
    path: '/tables/{full_name}',
    tags: ['Tables'],
    summary: 'Update a table owner',
    description: 'Transfers ownership of a table or view to an existing user.',
    successDescription: 'The table owner was successfully updated.',
  })
  .input(
    v.object({
      full_name: v.string(),
      owner: v.pipe(
        v.string(),
        v.description(
          'Username of the new owner. Only a metastore admin can transfer a view to another user.',
        ),
      ),
    }),
  )
  .output(TableInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
