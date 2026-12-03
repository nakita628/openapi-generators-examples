import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ viewId: v.string() }))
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
    v.object({
      viewId: v.string(),
      name: v.pipe(v.string(), v.description('The name of the view.')),
      tableId: v.pipe(v.string(), v.description('The ID of the table this view is based on.')),
      type: v.optional(
        v.pipe(
          v.literal('calculation'),
          v.description('The type of view - standard (empty value) or calculation.'),
        ),
      ),
      primaryDisplay: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A column used to display rows from this view - usually used when rendered in tables.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.partial(
            v.object({
              logicalOperator: v.pipe(
                v.picklist(['all', 'any']),
                v.description(
                  'When using groups this defines whether all of the filters must match, or only one of them.',
                ),
              ),
              onEmptyFilter: v.pipe(
                v.picklist(['all', 'none']),
                v.description('If no filters match, should the view return all rows, or no rows.'),
              ),
              groups: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      logicalOperator: v.pipe(
                        v.picklist(['all', 'any']),
                        v.description(
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                        ),
                      ),
                      filters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              operator: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'The type of search operation which is being performed.',
                                ),
                              ),
                              field: v.pipe(
                                v.string(),
                                v.description('The field in the view to perform the search on.'),
                              ),
                              value: v.pipe(
                                v.union([
                                  v.string(),
                                  v.number(),
                                  v.boolean(),
                                  v.object({}),
                                  v.array(v.any()),
                                ]),
                                v.description(
                                  'The value to search for - the type will depend on the operator in use.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('A list of filters to apply'),
                      ),
                      groups: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              logicalOperator: v.pipe(
                                v.picklist(['all', 'any']),
                                v.description(
                                  'When using groups this defines whether all of the filters must match, or only one of them.',
                                ),
                              ),
                              filters: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      operator: v.pipe(
                                        v.picklist([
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
                                        ]),
                                        v.description(
                                          'The type of search operation which is being performed.',
                                        ),
                                      ),
                                      field: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The field in the view to perform the search on.',
                                        ),
                                      ),
                                      value: v.pipe(
                                        v.union([
                                          v.string(),
                                          v.number(),
                                          v.boolean(),
                                          v.object({}),
                                          v.array(v.any()),
                                        ]),
                                        v.description(
                                          'The value to search for - the type will depend on the operator in use.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('A list of filters to apply'),
                              ),
                            }),
                          ),
                        ),
                        v.description('A grouping of filters to be applied.'),
                      ),
                    }),
                  ),
                ),
                v.description('A grouping of filters to be applied.'),
              ),
            }),
          ),
          v.description('Search parameters for view'),
        ),
      ),
      sort: v.optional(
        v.union([
          v.object({
            field: v.pipe(
              v.string(),
              v.description('The field from the table/view schema to sort on.'),
            ),
            order: v.optional(
              v.pipe(
                v.picklist(['ascending', 'descending']),
                v.description('The order in which to sort.'),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['string', 'number']),
                v.description('The type of sort to perform (by number, or by alphabetically).'),
              ),
            ),
          }),
          v.array(
            v.object({
              field: v.pipe(
                v.string(),
                v.description('The field from the table/view schema to sort on.'),
              ),
              order: v.optional(
                v.pipe(
                  v.picklist(['ascending', 'descending']),
                  v.description('The order in which to sort.'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['string', 'number']),
                  v.description('The type of sort to perform (by number, or by alphabetically).'),
                ),
              ),
            }),
          ),
        ]),
      ),
      schema: v.record(
        v.string(),
        v.union([
          v.partial(
            v.object({
              visible: v.pipe(
                v.boolean(),
                v.description(
                  'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                ),
              ),
              readonly: v.pipe(
                v.boolean(),
                v.description(
                  "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                ),
              ),
              order: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A number defining where the column shows up in tables, lowest being first.',
                ),
              ),
              width: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A width for the column, defined in pixels - this affects rendering in tables.',
                ),
              ),
              column: v.pipe(
                v.array(v.partial(v.object({ readonly: v.boolean() }))),
                v.description(
                  'If this is a relationship column, we can set the columns we wish to include',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              calculationType: v.pipe(
                v.picklist(['sum', 'avg', 'count', 'min', 'max']),
                v.description(
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                ),
              ),
              field: v.pipe(
                v.string(),
                v.description('The field from the table to perform the calculation on.'),
              ),
              distinct: v.pipe(
                v.boolean(),
                v.description(
                  'Can be used in tandem with the count calculation type, to count unique entries.',
                ),
              ),
            }),
          ),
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
  .input(v.object({ viewId: v.string() }))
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
    v.object({
      viewId: v.string(),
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
