import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      catalog_name: type('string'),
      schema_name: type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      full_name: type('string'),
      'read_streaming_table_as_managed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'read_materialized_view_as_managed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ full_name: type('string') }))
  .output(type('unknown'))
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
    type({
      full_name: type('string'),
      owner: type('string').describe(
        'Username of the new owner. Only a metastore admin can transfer a view to another user.',
      ),
    }),
  )
  .output(TableInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
