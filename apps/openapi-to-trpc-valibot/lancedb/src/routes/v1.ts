import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Table: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()), page_token: v.string() })))
    .output(v.partial(v.object({ tables: v.array(v.string()), page_token: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreate: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameQuery: t.procedure
    .input(
      v.object({
        name: v.string(),
        vector: v.pipe(v.any(), v.description('The targeted vector to search for. Required.\n')),
        vector_column: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The column to query, it can be inferred from the schema if there is only one vector column.\n',
            ),
          ),
        ),
        prefilter: v.optional(
          v.pipe(v.boolean(), v.description('Whether to prefilter the data. Optional.\n')),
        ),
        k: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of search results to return. Default is 10.\n'),
          ),
        ),
        distance_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
            ),
          ),
        ),
        bypass_vector_index: v.optional(
          v.pipe(v.boolean(), v.description('Whether to bypass vector index. Optional.\n')),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description('A filter expression that specifies the rows to query. Optional.\n'),
          ),
        ),
        columns: v.optional(
          v.pipe(v.array(v.string()), v.description('The columns to return. Optional.\n')),
        ),
        nprobe: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of probes to use for search. Optional.\n'),
          ),
        ),
        refine_factor: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The refine factor to use for search. Optional.\n'),
          ),
        ),
        fast_search: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to use fast search. Optional.\n'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                selected_col_1_to_return: v.any(),
                selected_col_n_to_return: v.any(),
                _distance: v.any(),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameInsert: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameMergeInsert: t.procedure
    .input(
      v.object({
        name: v.string(),
        on: v.string(),
        when_matched_update_all: v.optional(v.boolean()),
        when_matched_update_all_filt: v.optional(v.string()),
        when_not_matched_insert_all: v.optional(v.boolean()),
        when_not_matched_by_source_delete: v.optional(v.boolean()),
        when_not_matched_by_source_delete_filt: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDelete: t.procedure
    .input(
      v.object({
        name: v.string(),
        predicate: v.optional(
          v.pipe(
            v.string(),
            v.description('A filter expression that specifies the rows to delete.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDrop: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameDescribe: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          table: v.string(),
          version: v.pipe(v.number(), v.integer()),
          schema: v.string(),
          stats: v.object({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexList: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          indexes: v.array(
            v.partial(
              v.object({
                columns: v.array(v.string()),
                index_name: v.string(),
                index_uuid: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateIndex: t.procedure
    .input(
      v.object({
        name: v.string(),
        column: v.optional(v.string()),
        replace: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
          ),
        ),
        metric_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The metric type to use for the index. l2, Cosine, Dot are supported.\n'),
          ),
        ),
        index_type: v.optional(v.string()),
        custom_stop_words: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateScalarIndex: t.procedure
    .input(
      v.object({
        name: v.string(),
        column: v.optional(v.string()),
        index_type: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexIndexNameDrop: t.procedure
    .input(v.object({ name: v.string(), index_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
