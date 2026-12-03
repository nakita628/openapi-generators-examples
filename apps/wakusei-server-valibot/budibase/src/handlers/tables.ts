import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ tableId: v.string() }))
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
  .input(v.object({ tableId: v.string(), rowId: v.string() }))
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
  .input(v.object({ tableId: v.string(), rowId: v.string() }))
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
  .input(v.object({ tableId: v.string(), rowId: v.string() }))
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
    v.object({
      tableId: v.string(),
      query: v.partial(
        v.object({
          allOr: v.pipe(
            v.boolean(),
            v.description(
              'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
            ),
          ),
          string: v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('The value to search for in the column.')),
            ),
            v.description(
              'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
            ),
            v.metadata({ examples: [{ columnName1: 'value', columnName2: 'value' }] }),
          ),
          fuzzy: v.pipe(
            v.object({}),
            v.description(
              "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
            ),
          ),
          range: v.pipe(
            v.object({}),
            v.description(
              'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
            ),
            v.metadata({ examples: [{ columnName1: { low: 10, high: 20 } }] }),
          ),
          equal: v.pipe(
            v.object({}),
            v.description(
              'Searches for rows that have a column value that is exactly the value set.',
            ),
          ),
          notEqual: v.pipe(
            v.object({}),
            v.description(
              'Searches for any row which does not contain the specified column value.',
            ),
          ),
          empty: v.pipe(
            v.object({}),
            v.description(
              'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
            ),
            v.metadata({ examples: [{ columnName1: '' }] }),
          ),
          notEmpty: v.pipe(
            v.object({}),
            v.description('Searches for rows which have the specified column.'),
          ),
          oneOf: v.pipe(
            v.object({}),
            v.description(
              'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
            ),
          ),
          contains: v.pipe(
            v.object({}),
            v.description(
              'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
            ),
            v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
          ),
          notContains: v.pipe(
            v.object({}),
            v.description(
              'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
            ),
            v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
          ),
          containsAny: v.pipe(
            v.object({}),
            v.description(
              'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
            ),
            v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
          ),
        }),
      ),
      paginate: v.optional(
        v.pipe(v.boolean(), v.description('Enables pagination, by default this is disabled.')),
      ),
      bookmark: v.optional(
        v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer())]),
          v.description(
            'If retrieving another page, the bookmark from the previous request must be supplied.',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.partial(
            v.object({
              order: v.pipe(
                v.picklist(['ascending', 'descending']),
                v.description('The order of the sort, by default this is ascending.'),
              ),
              column: v.pipe(
                v.string(),
                v.description('The name of the column by which the rows will be sorted.'),
              ),
              type: v.pipe(
                v.picklist(['string', 'number']),
                v.description(
                  'Defines whether the column should be treated as a string or as numbers when sorting.',
                ),
              ),
            }),
          ),
          v.description('A set of parameters describing the sort behaviour of the search.'),
        ),
      ),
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
  .input(v.object({ tableId: v.string() }))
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
    v.object({
      tableId: v.string(),
      name: v.pipe(v.string(), v.description('The name of the table.')),
      primaryDisplay: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the column which should be used in relationship tags when relating to this table.',
          ),
        ),
      ),
      schema: v.record(
        v.string(),
        v.union([
          v.partial(
            v.object({
              type: v.pipe(v.literal('link'), v.description('A relationship column.')),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
              fieldName: v.pipe(
                v.string(),
                v.description(
                  'The name of the column which a relationship column is related to in another table.',
                ),
              ),
              tableId: v.pipe(
                v.string(),
                v.description('The ID of the table which a relationship column is related to.'),
              ),
              relationshipType: v.pipe(
                v.picklist(['one-to-many', 'many-to-one', 'many-to-many']),
                v.description(
                  'Defines the type of relationship that this column will be used for.',
                ),
              ),
              through: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                ),
              ),
              foreignKey: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                ),
              ),
              throughFrom: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                ),
              ),
              throughTo: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              type: v.pipe(v.literal('formula'), v.description('A formula column.')),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
              formula: v.pipe(
                v.string(),
                v.description(
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                ),
              ),
              formulaType: v.pipe(
                v.picklist(['static', 'dynamic']),
                v.description('Defines whether this is a static or dynamic formula.'),
              ),
            }),
          ),
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
                ),
              ),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
            }),
          ),
        ]),
      ),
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
  .input(v.object({ tableId: v.string() }))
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
