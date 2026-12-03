import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Table: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), page_token: z.string().exactOptional() }))
    .output(
      z.object({
        tables: z.array(z.string()).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreate: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameQuery: t.procedure
    .input(
      z.object({
        name: z.string(),
        vector: z.any().meta({ description: 'The targeted vector to search for. Required.\n' }),
        vector_column: z
          .string()
          .meta({
            description:
              'The column to query, it can be inferred from the schema if there is only one vector column.\n',
          })
          .exactOptional(),
        prefilter: z
          .boolean()
          .meta({ description: 'Whether to prefilter the data. Optional.\n' })
          .exactOptional(),
        k: z
          .int()
          .meta({ description: 'The number of search results to return. Default is 10.\n' })
          .exactOptional(),
        distance_type: z
          .string()
          .meta({
            description:
              'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
          })
          .exactOptional(),
        bypass_vector_index: z
          .boolean()
          .meta({ description: 'Whether to bypass vector index. Optional.\n' })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description: 'A filter expression that specifies the rows to query. Optional.\n',
          })
          .exactOptional(),
        columns: z
          .array(z.string())
          .meta({ description: 'The columns to return. Optional.\n' })
          .exactOptional(),
        nprobe: z
          .int()
          .meta({ description: 'The number of probes to use for search. Optional.\n' })
          .exactOptional(),
        refine_factor: z
          .int()
          .meta({ description: 'The refine factor to use for search. Optional.\n' })
          .exactOptional(),
        fast_search: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to use fast search. Optional.\n' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              selected_col_1_to_return: z.any().exactOptional(),
              selected_col_n_to_return: z.any().exactOptional(),
              _distance: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameInsert: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameMergeInsert: t.procedure
    .input(
      z.object({
        name: z.string(),
        on: z.string(),
        when_matched_update_all: z.boolean().exactOptional(),
        when_matched_update_all_filt: z.string().exactOptional(),
        when_not_matched_insert_all: z.boolean().exactOptional(),
        when_not_matched_by_source_delete: z.boolean().exactOptional(),
        when_not_matched_by_source_delete_filt: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDelete: t.procedure
    .input(
      z.object({
        name: z.string(),
        predicate: z
          .string()
          .meta({ description: 'A filter expression that specifies the rows to delete.\n' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDrop: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameDescribe: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        table: z.string().exactOptional(),
        version: z.int().exactOptional(),
        schema: z.string().exactOptional(),
        stats: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexList: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        indexes: z
          .array(
            z.object({
              columns: z.array(z.string()).exactOptional(),
              index_name: z.string().exactOptional(),
              index_uuid: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateIndex: t.procedure
    .input(
      z.object({
        name: z.string(),
        column: z.string().exactOptional(),
        replace: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
          })
          .exactOptional(),
        metric_type: z
          .string()
          .meta({
            description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
          })
          .exactOptional(),
        index_type: z.string().exactOptional(),
        custom_stop_words: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateScalarIndex: t.procedure
    .input(
      z.object({
        name: z.string(),
        column: z.string().exactOptional(),
        index_type: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexIndexNameDrop: t.procedure
    .input(z.object({ name: z.string(), index_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
