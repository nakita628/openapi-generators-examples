import { os } from '@orpc/server'
import * as z from 'zod'
import {
  NameSearchSchema,
  SearchOutputSchema,
  ViewOutputSchema,
  ViewSchema,
  ViewSearchSchema,
} from '../components'

export const postViews = os
  .route({
    method: 'POST',
    path: '/views',
    tags: ['views'],
    summary: 'Create a view',
    description: 'Create a view, this can be against an internal or external table.',
    successDescription:
      'Returns the created view, including the ID which has been generated for it.',
  })
  .input(ViewSchema)
  .output(ViewOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getViewsViewId = os
  .route({
    method: 'GET',
    path: '/views/{viewId}',
    tags: ['views'],
    summary: 'Retrieve a view',
    description: 'Lookup a view, this could be internal or external.',
    successDescription: 'Returns the retrieved view.',
  })
  .input(z.object({ viewId: z.string() }))
  .output(ViewOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putViewsViewId = os
  .route({
    method: 'PUT',
    path: '/views/{viewId}',
    tags: ['views'],
    summary: 'Update a view',
    description: 'Update a view, this can be against an internal or external table.',
    successDescription: 'Returns the updated view.',
  })
  .input(
    z.object({
      viewId: z.string(),
      name: z.string().meta({ description: 'The name of the view.' }),
      tableId: z.string().meta({ description: 'The ID of the table this view is based on.' }),
      type: z
        .literal('calculation')
        .meta({ description: 'The type of view - standard (empty value) or calculation.' })
        .exactOptional(),
      primaryDisplay: z
        .string()
        .meta({
          description:
            'A column used to display rows from this view - usually used when rendered in tables.',
        })
        .exactOptional(),
      query: z
        .object({
          logicalOperator: z
            .enum(['all', 'any'])
            .meta({
              description:
                'When using groups this defines whether all of the filters must match, or only one of them.',
            })
            .exactOptional(),
          onEmptyFilter: z
            .enum(['all', 'none'])
            .meta({
              description: 'If no filters match, should the view return all rows, or no rows.',
            })
            .exactOptional(),
          groups: z
            .array(
              z.object({
                logicalOperator: z
                  .enum(['all', 'any'])
                  .meta({
                    description:
                      'When using groups this defines whether all of the filters must match, or only one of them.',
                  })
                  .exactOptional(),
                filters: z
                  .array(
                    z.object({
                      operator: z
                        .enum([
                          'equal',
                          'notEqual',
                          'empty',
                          'notEmpty',
                          'fuzzy',
                          'string',
                          'contains',
                          'notContains',
                          'containsAny',
                          'oneOf',
                          'notOneOf',
                          'range',
                        ])
                        .meta({
                          description: 'The type of search operation which is being performed.',
                        })
                        .exactOptional(),
                      field: z
                        .string()
                        .meta({ description: 'The field in the view to perform the search on.' })
                        .exactOptional(),
                      value: z
                        .xor([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())])
                        .meta({
                          description:
                            'The value to search for - the type will depend on the operator in use.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'A list of filters to apply' })
                  .exactOptional(),
                groups: z
                  .array(
                    z.object({
                      logicalOperator: z
                        .enum(['all', 'any'])
                        .meta({
                          description:
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                        })
                        .exactOptional(),
                      filters: z
                        .array(
                          z.object({
                            operator: z
                              .enum([
                                'equal',
                                'notEqual',
                                'empty',
                                'notEmpty',
                                'fuzzy',
                                'string',
                                'contains',
                                'notContains',
                                'containsAny',
                                'oneOf',
                                'notOneOf',
                                'range',
                              ])
                              .meta({
                                description:
                                  'The type of search operation which is being performed.',
                              })
                              .exactOptional(),
                            field: z
                              .string()
                              .meta({
                                description: 'The field in the view to perform the search on.',
                              })
                              .exactOptional(),
                            value: z
                              .xor([
                                z.string(),
                                z.number(),
                                z.boolean(),
                                z.object({}),
                                z.array(z.any()),
                              ])
                              .meta({
                                description:
                                  'The value to search for - the type will depend on the operator in use.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'A list of filters to apply' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'A grouping of filters to be applied.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'A grouping of filters to be applied.' })
            .exactOptional(),
        })
        .meta({ description: 'Search parameters for view' })
        .exactOptional(),
      sort: z
        .xor([
          z.object({
            field: z
              .string()
              .meta({ description: 'The field from the table/view schema to sort on.' }),
            order: z
              .enum(['ascending', 'descending'])
              .meta({ description: 'The order in which to sort.' })
              .exactOptional(),
            type: z
              .enum(['string', 'number'])
              .meta({
                description: 'The type of sort to perform (by number, or by alphabetically).',
              })
              .exactOptional(),
          }),
          z.array(
            z.object({
              field: z
                .string()
                .meta({ description: 'The field from the table/view schema to sort on.' }),
              order: z
                .enum(['ascending', 'descending'])
                .meta({ description: 'The order in which to sort.' })
                .exactOptional(),
              type: z
                .enum(['string', 'number'])
                .meta({
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                })
                .exactOptional(),
            }),
          ),
        ])
        .exactOptional(),
      schema: z.record(
        z.string(),
        z.xor([
          z.object({
            visible: z
              .boolean()
              .meta({
                description:
                  'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
              })
              .exactOptional(),
            readonly: z
              .boolean()
              .meta({
                description:
                  "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
              })
              .exactOptional(),
            order: z
              .int()
              .meta({
                description:
                  'A number defining where the column shows up in tables, lowest being first.',
              })
              .exactOptional(),
            width: z
              .int()
              .meta({
                description:
                  'A width for the column, defined in pixels - this affects rendering in tables.',
              })
              .exactOptional(),
            column: z
              .array(z.object({ readonly: z.boolean().exactOptional() }))
              .meta({
                description:
                  'If this is a relationship column, we can set the columns we wish to include',
              })
              .exactOptional(),
          }),
          z.object({
            calculationType: z
              .enum(['sum', 'avg', 'count', 'min', 'max'])
              .meta({
                description:
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              })
              .exactOptional(),
            field: z
              .string()
              .meta({ description: 'The field from the table to perform the calculation on.' })
              .exactOptional(),
            distinct: z
              .boolean()
              .meta({
                description:
                  'Can be used in tandem with the count calculation type, to count unique entries.',
              })
              .exactOptional(),
          }),
        ]),
      ),
    }),
  )
  .output(ViewOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteViewsViewId = os
  .route({
    method: 'DELETE',
    path: '/views/{viewId}',
    tags: ['views'],
    summary: 'Delete a view',
    description: 'Delete a view, this can be against an internal or external table.',
    successDescription: 'Returns the deleted view.',
  })
  .input(z.object({ viewId: z.string() }))
  .output(ViewOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postViewsSearch = os
  .route({
    method: 'POST',
    path: '/views/search',
    tags: ['views'],
    summary: 'Search for views',
    description: 'Based on view properties (currently only name) search for views.',
    successDescription: 'Returns the found views, based on the search parameters.',
  })
  .input(NameSearchSchema)
  .output(ViewSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postViewsViewIdRowsSearch = os
  .route({
    method: 'POST',
    path: '/views/{viewId}/rows/search',
    tags: ['rows'],
    summary: 'Search for rows in a view',
    successDescription:
      'The response will contain an array of rows that match the search parameters.',
  })
  .input(
    z.object({
      viewId: z.string(),
      query: z.object({
        allOr: z
          .boolean()
          .meta({
            description:
              'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
          })
          .exactOptional(),
        string: z
          .record(
            z.string(),
            z.string().meta({ description: 'The value to search for in the column.' }),
          )
          .meta({
            description:
              'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
            examples: [{ columnName1: 'value', columnName2: 'value' }],
          })
          .exactOptional(),
        fuzzy: z
          .object({})
          .meta({
            description:
              "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
          })
          .exactOptional(),
        range: z
          .object({})
          .meta({
            description:
              'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
            examples: [{ columnName1: { low: 10, high: 20 } }],
          })
          .exactOptional(),
        equal: z
          .object({})
          .meta({
            description:
              'Searches for rows that have a column value that is exactly the value set.',
          })
          .exactOptional(),
        notEqual: z
          .object({})
          .meta({
            description: 'Searches for any row which does not contain the specified column value.',
          })
          .exactOptional(),
        empty: z
          .object({})
          .meta({
            description:
              'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
            examples: [{ columnName1: '' }],
          })
          .exactOptional(),
        notEmpty: z
          .object({})
          .meta({ description: 'Searches for rows which have the specified column.' })
          .exactOptional(),
        oneOf: z
          .object({})
          .meta({
            description:
              'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
          })
          .exactOptional(),
        contains: z
          .object({})
          .meta({
            description:
              'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          })
          .exactOptional(),
        notContains: z
          .object({})
          .meta({
            description:
              'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          })
          .exactOptional(),
        containsAny: z
          .object({})
          .meta({
            description:
              'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          })
          .exactOptional(),
      }),
      paginate: z
        .boolean()
        .meta({ description: 'Enables pagination, by default this is disabled.' })
        .exactOptional(),
      bookmark: z
        .xor([z.string(), z.int()])
        .meta({
          description:
            'If retrieving another page, the bookmark from the previous request must be supplied.',
        })
        .exactOptional(),
      limit: z
        .int()
        .meta({
          description:
            'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
        })
        .exactOptional(),
      sort: z
        .object({
          order: z
            .enum(['ascending', 'descending'])
            .meta({ description: 'The order of the sort, by default this is ascending.' })
            .exactOptional(),
          column: z
            .string()
            .meta({ description: 'The name of the column by which the rows will be sorted.' })
            .exactOptional(),
          type: z
            .enum(['string', 'number'])
            .meta({
              description:
                'Defines whether the column should be treated as a string or as numbers when sorting.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A set of parameters describing the sort behaviour of the search.' })
        .exactOptional(),
    }),
  )
  .output(SearchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
