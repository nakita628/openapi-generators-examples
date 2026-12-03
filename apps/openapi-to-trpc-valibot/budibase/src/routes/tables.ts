import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ tableId: v.string(), body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableIdRowsRowId: t.procedure
    .input(v.object({ tableId: v.string(), rowId: v.string() }))
    .output(RowOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableIdRowsRowId: t.procedure
    .input(v.object({ tableId: v.string(), rowId: v.string(), body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableIdRowsRowId: t.procedure
    .input(v.object({ tableId: v.string(), rowId: v.string() }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesTableIdRowsSearch: t.procedure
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
    .input(v.object({ tableId: v.string() }))
    .output(TableOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableId: t.procedure
    .input(v.object({ tableId: v.string() }))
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
