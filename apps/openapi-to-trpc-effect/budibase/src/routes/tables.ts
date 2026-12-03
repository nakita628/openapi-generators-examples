import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NameSearchSchema,
  RowOutputSchema,
  RowSchema,
  SearchOutputSchema,
  TableOutputSchema,
  TableSchema,
  TableSearchSchema,
} from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  postTablesTableIdRows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, body: RowSchema })))
    .output(Schema.toStandardSchemaV1(RowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableIdRowsRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RowOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableIdRowsRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tableId: Schema.String, rowId: Schema.String, body: RowSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableIdRowsRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesTableIdRowsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableId: Schema.String,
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
  postTables: t.procedure
    .input(Schema.toStandardSchemaV1(TableSchema))
    .output(Schema.toStandardSchemaV1(TableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TableOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableId: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the table.' }),
          primaryDisplay: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the column which should be used in relationship tags when relating to this table.',
            }),
          ),
          schema: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Literal('link').annotate({ description: 'A relationship column.' }),
                ),
                constraints: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    presence: Schema.optionalKey(
                      Schema.Union([
                        Schema.Boolean.annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Schema.Struct({
                          allowEmpty: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        }).annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                      ]),
                    ),
                    inclusion: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the column.' }),
                ),
                autocolumn: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Defines the width of the column in the data UI.',
                  }),
                ),
                fieldName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The name of the column which a relationship column is related to in another table.',
                  }),
                ),
                tableId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ID of the table which a relationship column is related to.',
                  }),
                ),
                relationshipType: Schema.optionalKey(
                  Schema.Literals(['one-to-many', 'many-to-one', 'many-to-many']).annotate({
                    description:
                      'Defines the type of relationship that this column will be used for.',
                  }),
                ),
                through: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                  }),
                ),
                foreignKey: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                  }),
                ),
                throughFrom: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                  }),
                ),
                throughTo: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                  }),
                ),
              }),
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Literal('formula').annotate({ description: 'A formula column.' }),
                ),
                constraints: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    presence: Schema.optionalKey(
                      Schema.Union([
                        Schema.Boolean.annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Schema.Struct({
                          allowEmpty: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        }).annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                      ]),
                    ),
                    inclusion: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the column.' }),
                ),
                autocolumn: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Defines the width of the column in the data UI.',
                  }),
                ),
                formula: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                  }),
                ),
                formulaType: Schema.optionalKey(
                  Schema.Literals(['static', 'dynamic']).annotate({
                    description: 'Defines whether this is a static or dynamic formula.',
                  }),
                ),
              }),
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      'Defines the type of the column, most explain themselves, a link column is a relationship.',
                  }),
                ),
                constraints: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    presence: Schema.optionalKey(
                      Schema.Union([
                        Schema.Boolean.annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Schema.Struct({
                          allowEmpty: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        }).annotate({
                          description: 'Defines whether the column is required or not.',
                        }),
                      ]),
                    ),
                    inclusion: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the column.' }),
                ),
                autocolumn: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Defines the width of the column in the data UI.',
                  }),
                ),
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(TableSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
