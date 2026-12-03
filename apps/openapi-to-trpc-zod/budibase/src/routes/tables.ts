import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ tableId: z.string(), body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableIdRowsRowId: t.procedure
    .input(z.object({ tableId: z.string(), rowId: z.string() }))
    .output(RowOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableIdRowsRowId: t.procedure
    .input(z.object({ tableId: z.string(), rowId: z.string(), body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableIdRowsRowId: t.procedure
    .input(z.object({ tableId: z.string(), rowId: z.string() }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesTableIdRowsSearch: t.procedure
    .input(
      z.object({
        tableId: z.string(),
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
              description:
                'Searches for any row which does not contain the specified column value.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTables: t.procedure
    .input(TableSchema)
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableId: t.procedure
    .input(z.object({ tableId: z.string() }))
    .output(TableOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableId: t.procedure
    .input(
      z.object({
        tableId: z.string(),
        name: z.string().meta({ description: 'The name of the table.' }),
        primaryDisplay: z
          .string()
          .meta({
            description:
              'The name of the column which should be used in relationship tags when relating to this table.',
          })
          .exactOptional(),
        schema: z.record(
          z.string(),
          z.xor([
            z.object({
              type: z
                .literal('link')
                .meta({ description: 'A relationship column.' })
                .exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
              fieldName: z
                .string()
                .meta({
                  description:
                    'The name of the column which a relationship column is related to in another table.',
                })
                .exactOptional(),
              tableId: z
                .string()
                .meta({
                  description: 'The ID of the table which a relationship column is related to.',
                })
                .exactOptional(),
              relationshipType: z
                .enum(['one-to-many', 'many-to-one', 'many-to-many'])
                .meta({
                  description:
                    'Defines the type of relationship that this column will be used for.',
                })
                .exactOptional(),
              through: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                })
                .exactOptional(),
              foreignKey: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                })
                .exactOptional(),
              throughFrom: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                })
                .exactOptional(),
              throughTo: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                })
                .exactOptional(),
            }),
            z.object({
              type: z.literal('formula').meta({ description: 'A formula column.' }).exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
              formula: z
                .string()
                .meta({
                  description:
                    'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                })
                .exactOptional(),
              formulaType: z
                .enum(['static', 'dynamic'])
                .meta({ description: 'Defines whether this is a static or dynamic formula.' })
                .exactOptional(),
            }),
            z.object({
              type: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Defines the type of the column, most explain themselves, a link column is a relationship.',
                })
                .exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
            }),
          ]),
        ),
      }),
    )
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableId: t.procedure
    .input(z.object({ tableId: z.string() }))
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesSearch: t.procedure
    .input(NameSearchSchema)
    .output(TableSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
