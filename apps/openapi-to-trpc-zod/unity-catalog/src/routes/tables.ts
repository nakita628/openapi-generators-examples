import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateTableSchema, ListTablesResponseSchema, TableInfoSchema } from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  getTables: t.procedure
    .input(
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z.int32().max(50).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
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
      z.object({
        full_name: z.string(),
        read_streaming_table_as_managed: z.boolean().default(true).exactOptional(),
        read_materialized_view_as_managed: z.boolean().default(true).exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TableInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesFullName: t.procedure
    .input(z.object({ full_name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTablesFullName: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        owner: z
          .string()
          .meta({
            description:
              'Username of the new owner. Only a metastore admin can transfer a view to another user.',
          }),
      }),
    )
    .output(TableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
