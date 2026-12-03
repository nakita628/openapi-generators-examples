import { os } from '@orpc/server'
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

export const getList = os
  .route({ method: 'GET', path: '/_list', description: 'Returns help for the List APIs.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListIndices = os
  .route({
    method: 'GET',
    path: '/_list/indices',
    description:
      'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
  })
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      health: CommonHealthStatusSchema.exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Return help information.' })
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      local: z
        .stringbool()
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
      pri: z.stringbool().default(false).exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: CommonSortOrderSchema.exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Verbose mode. Display column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListIndicesIndex = os
  .route({
    method: 'GET',
    path: '/_list/indices/{index}',
    description:
      'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
  })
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      health: CommonHealthStatusSchema.exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Return help information.' })
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      local: z
        .stringbool()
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
      pri: z.stringbool().default(false).exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: CommonSortOrderSchema.exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Verbose mode. Display column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListShards = os
  .route({
    method: 'GET',
    path: '/_list/shards',
    description: 'Returns paginated details of shard allocation on nodes.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Return help information.' })
        .exactOptional(),
      local: z
        .stringbool()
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: CommonSortOrderSchema.exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Verbose mode. Display column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListShardsIndex = os
  .route({
    method: 'GET',
    path: '/_list/shards/{index}',
    description: 'Returns paginated details of shard allocation on nodes.',
  })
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Return help information.' })
        .exactOptional(),
      local: z
        .stringbool()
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: CommonSortOrderSchema.exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Verbose mode. Display column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
