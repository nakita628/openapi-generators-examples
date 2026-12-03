import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndices: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z.int32().exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        indices: z.array(CatIndicesIndicesRecordSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndicesIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z.int32().exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        indices: z.array(CatIndicesIndicesRecordSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShards: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z.int32().exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        shards: z.array(CatShardsShardsRecordSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShardsIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z.int32().exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        shards: z.array(CatShardsShardsRecordSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
