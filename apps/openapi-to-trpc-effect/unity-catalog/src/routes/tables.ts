import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CreateTableSchema, ListTablesResponseSchema, TableInfoSchema } from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  getTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          schema_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTablesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTables: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTableSchema))
    .output(Schema.toStandardSchemaV1(TableInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          read_streaming_table_as_managed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          read_materialized_view_as_managed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesFullName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTablesFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          owner: Schema.String.annotate({
            description:
              'Username of the new owner. Only a metastore admin can transfer a view to another user.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
