import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NameSearchSchema,
  SearchOutputSchema,
  ViewOutputSchema,
  ViewSchema,
  ViewSearchSchema,
} from '../components'

const t = initTRPC.create()

export const viewsRouter = t.router({
  postViews: t.procedure
    .input(Schema.toStandardSchemaV1(ViewSchema))
    .output(Schema.toStandardSchemaV1(ViewOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewsViewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ViewOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the view.' }),
          tableId: Schema.String.annotate({
            description: 'The ID of the table this view is based on.',
          }),
          type: Schema.optionalKey(
            Schema.Literal('calculation').annotate({
              description: 'The type of view - standard (empty value) or calculation.',
            }),
          ),
          primaryDisplay: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A column used to display rows from this view - usually used when rendered in tables.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.Struct({
              logicalOperator: Schema.optionalKey(
                Schema.Literals(['all', 'any']).annotate({
                  description:
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                }),
              ),
              onEmptyFilter: Schema.optionalKey(
                Schema.Literals(['all', 'none']).annotate({
                  description: 'If no filters match, should the view return all rows, or no rows.',
                }),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    logicalOperator: Schema.optionalKey(
                      Schema.Literals(['all', 'any']).annotate({
                        description:
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                      }),
                    ),
                    filters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          operator: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({
                              description: 'The type of search operation which is being performed.',
                            }),
                          ),
                          field: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The field in the view to perform the search on.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.String,
                              Schema.Number,
                              Schema.Boolean,
                              Schema.Struct({}),
                              Schema.Array(Schema.Unknown),
                            ]).annotate({
                              description:
                                'The value to search for - the type will depend on the operator in use.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'A list of filters to apply' }),
                    ),
                    groups: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(
                            Schema.Literals(['all', 'any']).annotate({
                              description:
                                'When using groups this defines whether all of the filters must match, or only one of them.',
                            }),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                operator: Schema.optionalKey(
                                  Schema.Literals([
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
                                  ]).annotate({
                                    description:
                                      'The type of search operation which is being performed.',
                                  }),
                                ),
                                field: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The field in the view to perform the search on.',
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String,
                                    Schema.Number,
                                    Schema.Boolean,
                                    Schema.Struct({}),
                                    Schema.Array(Schema.Unknown),
                                  ]).annotate({
                                    description:
                                      'The value to search for - the type will depend on the operator in use.',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'A list of filters to apply' }),
                          ),
                        }),
                      ).annotate({ description: 'A grouping of filters to be applied.' }),
                    ),
                  }),
                ).annotate({ description: 'A grouping of filters to be applied.' }),
              ),
            }).annotate({ description: 'Search parameters for view' }),
          ),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                field: Schema.String.annotate({
                  description: 'The field from the table/view schema to sort on.',
                }),
                order: Schema.optionalKey(
                  Schema.Literals(['ascending', 'descending']).annotate({
                    description: 'The order in which to sort.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['string', 'number']).annotate({
                    description: 'The type of sort to perform (by number, or by alphabetically).',
                  }),
                ),
              }),
              Schema.Array(
                Schema.Struct({
                  field: Schema.String.annotate({
                    description: 'The field from the table/view schema to sort on.',
                  }),
                  order: Schema.optionalKey(
                    Schema.Literals(['ascending', 'descending']).annotate({
                      description: 'The order in which to sort.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['string', 'number']).annotate({
                      description: 'The type of sort to perform (by number, or by alphabetically).',
                    }),
                  ),
                }),
              ),
            ]),
          ),
          schema: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Struct({
                visible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                  }),
                ),
                readonly: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'A number defining where the column shows up in tables, lowest being first.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'A width for the column, defined in pixels - this affects rendering in tables.',
                  }),
                ),
                column: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({ readonly: Schema.optionalKey(Schema.Boolean) }),
                  ).annotate({
                    description:
                      'If this is a relationship column, we can set the columns we wish to include',
                  }),
                ),
              }),
              Schema.Struct({
                calculationType: Schema.optionalKey(
                  Schema.Literals(['sum', 'avg', 'count', 'min', 'max']).annotate({
                    description:
                      'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                  }),
                ),
                field: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The field from the table to perform the calculation on.',
                  }),
                ),
                distinct: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Can be used in tandem with the count calculation type, to count unique entries.',
                  }),
                ),
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteViewsViewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ViewOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postViewsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(ViewSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postViewsViewIdRowsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.String,
          query: Schema.Struct({
            allOr: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
              }),
            ),
            string: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.annotate({ description: 'The value to search for in the column.' }),
              ).annotate({
                description:
                  'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
                jsonSchemaExamples: [{ columnName1: 'value', columnName2: 'value' }],
              }),
            ),
            fuzzy: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
              }),
            ),
            range: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
                jsonSchemaExamples: [{ columnName1: { low: 10, high: 20 } }],
              }),
            ),
            equal: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches for rows that have a column value that is exactly the value set.',
              }),
            ),
            notEqual: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches for any row which does not contain the specified column value.',
              }),
            ),
            empty: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
                jsonSchemaExamples: [{ columnName1: '' }],
              }),
            ),
            notEmpty: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'Searches for rows which have the specified column.',
              }),
            ),
            oneOf: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
              }),
            ),
            contains: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
                jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
              }),
            ),
            notContains: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
                jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
              }),
            ),
            containsAny: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
                jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
              }),
            ),
          }),
          paginate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enables pagination, by default this is disabled.',
            }),
          ),
          bookmark: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
              description:
                'If retrieving another page, the bookmark from the previous request must be supplied.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Struct({
              order: Schema.optionalKey(
                Schema.Literals(['ascending', 'descending']).annotate({
                  description: 'The order of the sort, by default this is ascending.',
                }),
              ),
              column: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the column by which the rows will be sorted.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['string', 'number']).annotate({
                  description:
                    'Defines whether the column should be treated as a string or as numbers when sorting.',
                }),
              ),
            }).annotate({
              description: 'A set of parameters describing the sort behaviour of the search.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
