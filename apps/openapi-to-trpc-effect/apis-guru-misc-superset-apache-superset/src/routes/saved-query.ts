import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DistincResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
} from '../components'

const t = initTRPC.create()

export const savedQueryRouter = t.router({
  getSavedQuery: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SavedQueryRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSavedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(SavedQueryRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(SavedQueryRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSavedQuery: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedQueryInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedQueryDistinctColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistincResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedQueryExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSavedQueryImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedQueryRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedQueryPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SavedQueryRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSavedQueryPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          db_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(SavedQueryRestApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSavedQueryPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
