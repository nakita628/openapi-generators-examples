import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatIndicesIndicesRecordSchema,
  CatShardsShardsRecordSchema,
  CommonByteUnitSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonHealthStatusSchema,
  CommonIndicesSchema,
  CommonSortOrderSchema,
  CommonStringOrStringArraySchema,
  CommonTimeUnitSchema,
} from '../components'

const t = initTRPC.create()

export const listRouter = t.router({
  getList: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndices: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the Accept header, such as `JSON`, `YAML`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        health: v.optional(CommonHealthStatusSchema),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Return help information.')),
        include_unloaded_segments: v.optional(v.boolean(), false),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Return local information, do not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        next_token: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Token to retrieve next page of indexes.')),
        ),
        pri: v.optional(v.boolean(), false),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(CommonSortOrderSchema),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Verbose mode. Display column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          next_token: v.nullable(v.string()),
          indices: v.array(CatIndicesIndicesRecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndicesIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the Accept header, such as `JSON`, `YAML`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        health: v.optional(CommonHealthStatusSchema),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Return help information.')),
        include_unloaded_segments: v.optional(v.boolean(), false),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Return local information, do not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        next_token: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Token to retrieve next page of indexes.')),
        ),
        pri: v.optional(v.boolean(), false),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(CommonSortOrderSchema),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Verbose mode. Display column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          next_token: v.nullable(v.string()),
          indices: v.array(CatIndicesIndicesRecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShards: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the Accept header, such as `JSON`, `YAML`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Return help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Return local information, do not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        next_token: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Token to retrieve next page of shards.')),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(CommonSortOrderSchema),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Verbose mode. Display column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          next_token: v.nullable(v.string()),
          shards: v.array(CatShardsShardsRecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShardsIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the Accept header, such as `JSON`, `YAML`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Return help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Return local information, do not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        next_token: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Token to retrieve next page of shards.')),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(CommonSortOrderSchema),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Verbose mode. Display column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          next_token: v.nullable(v.string()),
          shards: v.array(CatShardsShardsRecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
