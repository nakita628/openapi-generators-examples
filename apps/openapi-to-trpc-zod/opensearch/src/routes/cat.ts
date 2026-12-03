import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatClusterManagerClusterManagerRecordSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentReplicationSegmentReplicationRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CommonByteUnitSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonHealthStatusSchema,
  CommonIndicesSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeIdsSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonTimeUnitSchema,
} from '../components'

const t = initTRPC.create()

export const catRouter = t.router({
  getCat: t.procedure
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
  getCatAliases: t.procedure
    .input(
      z.object({
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatClusterManager: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatClusterManagerClusterManagerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      z.object({
        fields: CommonFieldsSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        ts: z.boolean().default(true).exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatHealthHealthRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndices: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatMasterMasterRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodeattrsNodeAttributesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        full_id: CommonStringifiedBooleanSchema.default(false).exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodesNodesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatPendingTasksPendingTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegments: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        pit_id: z.array(z.string()),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegmentsAll: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatPluginsPluginsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecovery: t.procedure
    .input(
      z.object({
        active_only: z.boolean().default(false).exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        active_only: z.boolean().default(false).exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRepositoriesRepositoriesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplication: t.procedure
    .input(
      z.object({
        active_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        completed_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        shards: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplicationIndex: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        active_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        completed_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        shards: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        repository: CommonNamesSchema,
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      z.object({
        repository: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTasks: t.procedure
    .input(
      z.object({
        actions: z.array(z.string()).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        nodes: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTasksTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .int32()
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      z.object({
        thread_pool_patterns: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .boolean()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .int32()
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .boolean()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
