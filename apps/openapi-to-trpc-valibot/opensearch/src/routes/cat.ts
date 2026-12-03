import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getCatAliases: t.procedure
    .input(
      v.object({
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to return information from the local node only instead of from the cluster manager node.',
          ),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      v.object({
        name: CommonNamesSchema,
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to return information from the local node only instead of from the cluster manager node.',
          ),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the HTTP `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      v.object({
        node_id: CommonNodeIdsSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the HTTP `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatClusterManager: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the HTTP `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatClusterManagerClusterManagerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      v.object({
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        fields: v.optional(CommonFieldsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      v.object({
        fields: CommonFieldsSchema,
        bytes: v.optional(CommonByteUnitSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      v.object({
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        ts: v.optional(v.boolean(), true),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatHealthHealthRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndices: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        health: v.optional(CommonHealthStatusSchema),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        include_unloaded_segments: v.optional(v.boolean(), false),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pri: v.optional(v.boolean(), false),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        health: v.optional(CommonHealthStatusSchema),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        include_unloaded_segments: v.optional(v.boolean(), false),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pri: v.optional(v.boolean(), false),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatMasterMasterRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatNodeattrsNodeAttributesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        full_id: v.optional(CommonStringifiedBooleanSchema, false),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatNodesNodesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatPendingTasksPendingTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegments: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        pit_id: v.array(v.string()),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegmentsAll: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatPluginsPluginsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecovery: t.procedure
    .input(
      v.object({
        active_only: v.optional(v.boolean(), false),
        bytes: v.optional(CommonByteUnitSchema),
        detailed: v.optional(v.boolean(), false),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        index: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            ),
          ),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        active_only: v.optional(v.boolean(), false),
        bytes: v.optional(CommonByteUnitSchema),
        detailed: v.optional(v.boolean(), false),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatRepositoriesRepositoriesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplication: t.procedure
    .input(
      v.object({
        active_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response only includes ongoing segment replication events.',
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
            ),
          ),
        ),
        bytes: v.optional(CommonByteUnitSchema),
        completed_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response only includes the last-completed segment replication events.',
          ),
        ),
        detailed: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        ignore_throttled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the specified concrete indexes should be ignored when missing or closed.',
            ),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            ),
          ),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        shards: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of shards to display.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        timeout: v.optional(CommonDurationSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSegmentReplicationSegmentReplicationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplicationIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        active_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response only includes ongoing segment replication events.',
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
            ),
          ),
        ),
        bytes: v.optional(CommonByteUnitSchema),
        completed_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response only includes the last-completed segment replication events.',
          ),
        ),
        detailed: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        ignore_throttled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the specified concrete indexes should be ignored when missing or closed.',
            ),
          ),
        ),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        shards: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of shards to display.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        timeout: v.optional(CommonDurationSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSegmentReplicationSegmentReplicationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      v.object({
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        bytes: v.optional(CommonByteUnitSchema),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        repository: CommonNamesSchema,
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      v.object({
        repository: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTasks: t.procedure
    .input(
      v.object({
        actions: v.optional(v.array(v.string())),
        detailed: v.optional(v.boolean(), false),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        nodes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
            ),
          ),
        ),
        parent_task_id: v.optional(v.string()),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        time: v.optional(CommonTimeUnitSchema),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatTasksTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The multiplier in which to display values.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      v.object({
        thread_pool_patterns: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description('A short version of the `Accept` header, such as `json` or `yaml`.'),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names to display.'),
          ),
        ),
        help: v.pipe(v.optional(v.boolean(), false), v.description('Returns help information.')),
        local: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Returns local information but does not retrieve the state from the cluster manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        s: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of column names or column aliases to sort by.'),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The multiplier in which to display values.'),
          ),
        ),
        v: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables verbose mode, which displays column headers.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
