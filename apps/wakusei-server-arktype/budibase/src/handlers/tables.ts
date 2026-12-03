import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  NameSearchSchema,
  RowOutputSchema,
  SearchOutputSchema,
  TableOutputSchema,
  TableSchema,
  TableSearchSchema,
} from '../components'

export const postTablesTableIdRows = os
  .route({
    method: 'POST',
    path: '/tables/{tableId}/rows',
    tags: ['rows'],
    summary: 'Create a row',
    description: 'Creates a row within the specified table.',
    successDescription:
      'Returns the created row, including the ID which has been generated for it. This can be found in the Budibase portal, viewed under the developer information.',
  })
  .input(type({ tableId: type('string') }))
  .output(RowOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesTableIdRowsRowId = os
  .route({
    method: 'GET',
    path: '/tables/{tableId}/rows/{rowId}',
    tags: ['rows'],
    summary: 'Retrieve a row',
    description:
      'This gets a single row, it will be enriched with the full related rows, rather than the squashed "primaryDisplay" format returned by the search endpoint.',
    successDescription: 'Returns the retrieved row.',
  })
  .input(type({ tableId: type('string'), rowId: type('string') }))
  .output(RowOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTablesTableIdRowsRowId = os
  .route({
    method: 'PUT',
    path: '/tables/{tableId}/rows/{rowId}',
    tags: ['rows'],
    summary: 'Update a row',
    description: 'Updates a row within the specified table.',
    successDescription:
      'Returns the created row, including the ID which has been generated for it.',
  })
  .input(type({ tableId: type('string'), rowId: type('string') }))
  .output(RowOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTablesTableIdRowsRowId = os
  .route({
    method: 'DELETE',
    path: '/tables/{tableId}/rows/{rowId}',
    tags: ['rows'],
    summary: 'Delete a row',
    description: 'Deletes a row within the specified table.',
    successDescription:
      'Returns the deleted row, including the ID which has been generated for it.',
  })
  .input(type({ tableId: type('string'), rowId: type('string') }))
  .output(RowOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTablesTableIdRowsSearch = os
  .route({
    method: 'POST',
    path: '/tables/{tableId}/rows/search',
    tags: ['rows'],
    summary: 'Search for rows',
    successDescription:
      'The response will contain an array of rows that match the search parameters.',
  })
  .input(
    type({
      tableId: type('string'),
      query: type({
        'allOr?': type('boolean').describe(
          'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
        ),
        'string?': type({
          '[string]': type('string').describe('The value to search for in the column.'),
        }).describe(
          'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
        ),
        'fuzzy?': type({}).describe(
          "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
        ),
        'range?': type({}).describe(
          'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
        ),
        'equal?': type({}).describe(
          'Searches for rows that have a column value that is exactly the value set.',
        ),
        'notEqual?': type({}).describe(
          'Searches for any row which does not contain the specified column value.',
        ),
        'empty?': type({}).describe(
          'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
        ),
        'notEmpty?': type({}).describe('Searches for rows which have the specified column.'),
        'oneOf?': type({}).describe(
          'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
        ),
        'contains?': type({}).describe(
          'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
        ),
        'notContains?': type({}).describe(
          'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
        ),
        'containsAny?': type({}).describe(
          'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
        ),
      }),
      'paginate?': type('boolean').describe('Enables pagination, by default this is disabled.'),
      'bookmark?': type('string | number.integer').describe(
        'If retrieving another page, the bookmark from the previous request must be supplied.',
      ),
      'limit?': type('number.integer').describe(
        'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
      ),
      'sort?': type({
        'order?': type("'ascending' | 'descending'").describe(
          'The order of the sort, by default this is ascending.',
        ),
        'column?': type('string').describe(
          'The name of the column by which the rows will be sorted.',
        ),
        'type?': type("'string' | 'number'").describe(
          'Defines whether the column should be treated as a string or as numbers when sorting.',
        ),
      }).describe('A set of parameters describing the sort behaviour of the search.'),
    }),
  )
  .output(SearchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTables = os
  .route({
    method: 'POST',
    path: '/tables',
    tags: ['tables'],
    summary: 'Create a table',
    description: 'Create a table, this could be internal or external.',
    successDescription:
      'Returns the created table, including the ID which has been generated for it. This can be internal or external datasources.',
  })
  .input(TableSchema)
  .output(TableOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesTableId = os
  .route({
    method: 'GET',
    path: '/tables/{tableId}',
    tags: ['tables'],
    summary: 'Retrieve a table',
    description: 'Lookup a table, this could be internal or external.',
    successDescription: 'Returns the retrieved table.',
  })
  .input(type({ tableId: type('string') }))
  .output(TableOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTablesTableId = os
  .route({
    method: 'PUT',
    path: '/tables/{tableId}',
    tags: ['tables'],
    summary: 'Update a table',
    description: 'Update a table, this could be internal or external.',
    successDescription: 'Returns the updated table.',
  })
  .input(
    type({
      tableId: type('string'),
      name: type('string').describe('The name of the table.'),
      'primaryDisplay?': type('string').describe(
        'The name of the column which should be used in relationship tags when relating to this table.',
      ),
      schema: type({
        '[string]': type(
          type(
            type({
              'type?': type("'link'").describe('A relationship column.'),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
              'fieldName?': type('string').describe(
                'The name of the column which a relationship column is related to in another table.',
              ),
              'tableId?': type('string').describe(
                'The ID of the table which a relationship column is related to.',
              ),
              'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
                'Defines the type of relationship that this column will be used for.',
              ),
              'through?': type('string').describe(
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
              ),
              'foreignKey?': type('string').describe(
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
              ),
              'throughFrom?': type('string').describe(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
              ),
              'throughTo?': type('string').describe(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
              ),
            }),
          ).or(
            type({
              'type?': type("'formula'").describe('A formula column.'),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
              'formula?': type('string').describe(
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
              ),
              'formulaType?': type("'static' | 'dynamic'").describe(
                'Defines whether this is a static or dynamic formula.',
              ),
            }),
          ),
        ).or(
          type({
            'type?': type
              .enumerated(
                'string',
                'longform',
                'options',
                'number',
                'boolean',
                'array',
                'datetime',
                'attachment',
                'attachment_single',
                'auto',
                'ai',
                'json',
                'internal',
                'barcodeqr',
                'signature_single',
                'bigint',
                'bb_reference',
                'bb_reference_single',
              )
              .describe(
                'Defines the type of the column, most explain themselves, a link column is a relationship.',
              ),
            'constraints?': type({
              'type?': 'string',
              'presence?': type(
                type('boolean').describe('Defines whether the column is required or not.'),
              ).or(
                type({
                  'allowEmpty?': type('boolean').describe(
                    'Defines whether the value is allowed to be empty or not.',
                  ),
                }).describe('Defines whether the column is required or not.'),
              ),
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
          }),
        ),
      }),
    }),
  )
  .output(TableOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTablesTableId = os
  .route({
    method: 'DELETE',
    path: '/tables/{tableId}',
    tags: ['tables'],
    summary: 'Delete a table',
    description: 'Delete a table, this could be internal or external.',
    successDescription: 'Returns the deleted table.',
  })
  .input(type({ tableId: type('string') }))
  .output(TableOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTablesSearch = os
  .route({
    method: 'POST',
    path: '/tables/search',
    tags: ['tables'],
    summary: 'Search for tables',
    description:
      'Based on table properties (currently only name) search for tables. This could be an internal or an external table.',
    successDescription: 'Returns the found tables, based on the search parameters.',
  })
  .input(NameSearchSchema)
  .output(TableSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
