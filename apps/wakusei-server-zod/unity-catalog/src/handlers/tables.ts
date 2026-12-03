import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      catalog_name: z.string(),
      schema_name: z.string(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(50),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
    z.object({
      full_name: z.string(),
      read_streaming_table_as_managed: z.stringbool().default(true).exactOptional(),
      read_materialized_view_as_managed: z.stringbool().default(true).exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ full_name: z.string() }))
  .output(z.any())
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
    z.object({
      full_name: z.string(),
      owner: z
        .string()
        .meta({
          description:
            'Username of the new owner. Only a metastore admin can transfer a view to another user.',
        }),
    }),
  )
  .output(TableInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
