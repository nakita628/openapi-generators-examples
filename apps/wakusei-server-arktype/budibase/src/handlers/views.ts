import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ viewId: type('string') }))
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
    type({
      viewId: type('string'),
      name: type('string').describe('The name of the view.'),
      tableId: type('string').describe('The ID of the table this view is based on.'),
      'type?': type("'calculation'").describe(
        'The type of view - standard (empty value) or calculation.',
      ),
      'primaryDisplay?': type('string').describe(
        'A column used to display rows from this view - usually used when rendered in tables.',
      ),
      'query?': type({
        'logicalOperator?': type("'all' | 'any'").describe(
          'When using groups this defines whether all of the filters must match, or only one of them.',
        ),
        'onEmptyFilter?': type("'all' | 'none'").describe(
          'If no filters match, should the view return all rows, or no rows.',
        ),
        'groups?': type(
          type({
            'logicalOperator?': type("'all' | 'any'").describe(
              'When using groups this defines whether all of the filters must match, or only one of them.',
            ),
            'filters?': type(
              type({
                'operator?': type(
                  "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                ).describe('The type of search operation which is being performed.'),
                'field?': type('string').describe(
                  'The field in the view to perform the search on.',
                ),
                'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                  .or('unknown[]')
                  .describe(
                    'The value to search for - the type will depend on the operator in use.',
                  ),
              }),
            )
              .array()
              .describe('A list of filters to apply'),
            'groups?': type(
              type({
                'logicalOperator?': type("'all' | 'any'").describe(
                  'When using groups this defines whether all of the filters must match, or only one of them.',
                ),
                'filters?': type(
                  type({
                    'operator?': type(
                      "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                    ).describe('The type of search operation which is being performed.'),
                    'field?': type('string').describe(
                      'The field in the view to perform the search on.',
                    ),
                    'value?': type(
                      type(type(type('string').or('number')).or('boolean')).or(type({})),
                    )
                      .or('unknown[]')
                      .describe(
                        'The value to search for - the type will depend on the operator in use.',
                      ),
                  }),
                )
                  .array()
                  .describe('A list of filters to apply'),
              }),
            )
              .array()
              .describe('A grouping of filters to be applied.'),
          }),
        )
          .array()
          .describe('A grouping of filters to be applied.'),
      }).describe('Search parameters for view'),
      'sort?': type(
        type({
          field: type('string').describe('The field from the table/view schema to sort on.'),
          'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
          'type?': type("'string' | 'number'").describe(
            'The type of sort to perform (by number, or by alphabetically).',
          ),
        }),
      ).or(
        type(
          type({
            field: type('string').describe('The field from the table/view schema to sort on.'),
            'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
            'type?': type("'string' | 'number'").describe(
              'The type of sort to perform (by number, or by alphabetically).',
            ),
          }),
        ).array(),
      ),
      schema: type({
        '[string]': type(
          type({
            'visible?': type('boolean').describe(
              'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
            ),
            'readonly?': type('boolean').describe(
              "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
            ),
            'order?': type('number.integer').describe(
              'A number defining where the column shows up in tables, lowest being first.',
            ),
            'width?': type('number.integer').describe(
              'A width for the column, defined in pixels - this affects rendering in tables.',
            ),
            'column?': type(type({ 'readonly?': 'boolean' }))
              .array()
              .describe(
                'If this is a relationship column, we can set the columns we wish to include',
              ),
          }),
        ).or(
          type({
            'calculationType?': type("'sum' | 'avg' | 'count' | 'min' | 'max'").describe(
              'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
            ),
            'field?': type('string').describe(
              'The field from the table to perform the calculation on.',
            ),
            'distinct?': type('boolean').describe(
              'Can be used in tandem with the count calculation type, to count unique entries.',
            ),
          }),
        ),
      }),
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
  .input(type({ viewId: type('string') }))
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
    type({
      viewId: type('string'),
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
