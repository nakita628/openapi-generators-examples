import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateTableSchema, ListTablesResponseSchema, TableInfoSchema } from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  getTables: t.procedure
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
      }),
    )
    .output(ListTablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTables: t.procedure
    .input(CreateTableSchema)
    .output(TableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesFullName: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        read_streaming_table_as_managed: v.optional(v.boolean(), true),
        read_materialized_view_as_managed: v.optional(v.boolean(), true),
        include_browse: v.optional(v.boolean(), false),
      }),
    )
    .output(TableInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesFullName: t.procedure
    .input(v.object({ full_name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTablesFullName: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            'Username of the new owner. Only a metastore admin can transfer a view to another user.',
          ),
        ),
      }),
    )
    .output(TableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
