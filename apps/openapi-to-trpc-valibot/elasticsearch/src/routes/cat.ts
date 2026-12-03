import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatCircuitBreakerCircuitBreakerRecordSchema,
  CatComponentTemplatesComponentTemplateSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
  CatMlDatafeedsDatafeedsRecordSchema,
  CatMlJobsJobsRecordSchema,
  CatMlTrainedModelsTrainedModelsRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CatTransformsTransformsRecordSchema,
  CatTypesCatAliasesColumnsSchema,
  CatTypesCatAllocationColumnsSchema,
  CatTypesCatAnomalyDetectorColumnsSchema,
  CatTypesCatCircuitBreakerColumnsSchema,
  CatTypesCatComponentColumnsSchema,
  CatTypesCatCountColumnsSchema,
  CatTypesCatDatafeedColumnsSchema,
  CatTypesCatDfaColumnsSchema,
  CatTypesCatFieldDataColumnsSchema,
  CatTypesCatHealthColumnsSchema,
  CatTypesCatIndicesColumnsSchema,
  CatTypesCatMasterColumnsSchema,
  CatTypesCatNodeColumnsSchema,
  CatTypesCatNodeattrsColumnsSchema,
  CatTypesCatPendingTasksColumnsSchema,
  CatTypesCatPluginsColumnsSchema,
  CatTypesCatRecoveryColumnsSchema,
  CatTypesCatSegmentsColumnsSchema,
  CatTypesCatShardColumnsSchema,
  CatTypesCatSnapshotsColumnsSchema,
  CatTypesCatTasksColumnsSchema,
  CatTypesCatTemplatesColumnsSchema,
  CatTypesCatThreadPoolColumnsSchema,
  CatTypesCatTrainedModelsColumnsSchema,
  CatTypesCatTransformColumnsSchema,
  TypesBytesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesHealthStatusSchema,
  TypesIdSchema,
  TypesIndicesSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeIdsSchema,
  TypesTimeUnitSchema,
} from '../components'

const t = initTRPC.create()

export const catRouter = t.router({
  getCatAliases: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatAliasesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        h: v.optional(CatTypesCatAliasesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatAllocationColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        h: v.optional(CatTypesCatAllocationColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreaker: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatCircuitBreakerColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatCircuitBreakerCircuitBreakerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreakerCircuitBreakerPatterns: t.procedure
    .input(
      v.object({
        circuit_breaker_patterns: v.union([v.string(), v.array(v.string())]),
        h: v.optional(CatTypesCatCircuitBreakerColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatCircuitBreakerCircuitBreakerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplates: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatComponentColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatComponentTemplatesComponentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplatesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        h: v.optional(CatTypesCatComponentColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatComponentTemplatesComponentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatCountColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
        body: v.object({}),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCount: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatCountColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
        body: v.object({}),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        h: v.optional(CatTypesCatCountColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
        body: v.object({}),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCountIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        h: v.optional(CatTypesCatCountColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
        body: v.object({}),
      }),
    )
    .output(v.array(CatCountCountRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      v.object({
        fields: v.optional(TypesFieldsSchema),
        h: v.optional(CatTypesCatFieldDataColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      v.object({
        fields: TypesFieldsSchema,
        h: v.optional(CatTypesCatFieldDataColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      v.object({
        ts: v.optional(v.boolean(), true),
        h: v.optional(CatTypesCatHealthColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatHealthHealthRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCat: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatIndices: t.procedure
    .input(
      v.object({
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open,closed'),
        health: v.optional(TypesHealthStatusSchema),
        include_unloaded_segments: v.optional(v.boolean(), false),
        pri: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        h: v.optional(CatTypesCatIndicesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open,closed'),
        health: v.optional(TypesHealthStatusSchema),
        include_unloaded_segments: v.optional(v.boolean(), false),
        pri: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        h: v.optional(CatTypesCatIndicesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatMasterColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMasterMasterRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalytics: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), false),
        h: v.optional(CatTypesCatDfaColumnsSchema, 'create_time,id,state,type'),
        s: v.optional(CatTypesCatDfaColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalyticsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), false),
        h: v.optional(CatTypesCatDfaColumnsSchema, 'create_time,id,state,type'),
        s: v.optional(CatTypesCatDfaColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeeds: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(CatTypesCatDatafeedColumnsSchema, 'id,state,buckets.count,search.count'),
        s: v.optional(CatTypesCatDatafeedColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlDatafeedsDatafeedsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(CatTypesCatDatafeedColumnsSchema, 'id,state,buckets.count,search.count'),
        s: v.optional(CatTypesCatDatafeedColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlDatafeedsDatafeedsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectors: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(
          CatTypesCatAnomalyDetectorColumnsSchema,
          'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
        ),
        s: v.optional(CatTypesCatAnomalyDetectorColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlJobsJobsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectorsJobId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(
          CatTypesCatAnomalyDetectorColumnsSchema,
          'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
        ),
        s: v.optional(CatTypesCatAnomalyDetectorColumnsSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlJobsJobsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModels: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(CatTypesCatTrainedModelsColumnsSchema),
        s: v.optional(CatTypesCatTrainedModelsColumnsSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlTrainedModelsTrainedModelsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModelsModelId: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        h: v.optional(CatTypesCatTrainedModelsColumnsSchema),
        s: v.optional(CatTypesCatTrainedModelsColumnsSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatMlTrainedModelsTrainedModelsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatNodeattrsColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatNodeattrsNodeAttributesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      v.object({
        full_id: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        h: v.optional(
          CatTypesCatNodeColumnsSchema,
          'ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name',
        ),
        s: v.optional(TypesNamesSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatNodesNodesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatPendingTasksColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatPendingTasksPendingTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatPluginsColumnsSchema),
        s: v.optional(TypesNamesSchema),
        include_bootstrap: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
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
        detailed: v.optional(v.boolean(), false),
        index: v.optional(TypesIndicesSchema),
        h: v.optional(CatTypesCatRecoveryColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        active_only: v.optional(v.boolean(), false),
        detailed: v.optional(v.boolean(), false),
        h: v.optional(CatTypesCatRecoveryColumnsSchema),
        s: v.optional(TypesNamesSchema),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      v.object({
        h: v.optional(TypesNamesSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatRepositoriesRepositoriesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      v.object({
        h: v.optional(
          CatTypesCatSegmentsColumnsSchema,
          'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
        ),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        allow_no_indices: v.optional(v.boolean(), true),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_closed: v.optional(v.boolean(), false),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        h: v.optional(
          CatTypesCatSegmentsColumnsSchema,
          'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
        ),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        allow_no_indices: v.optional(v.boolean(), true),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_closed: v.optional(v.boolean(), false),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatShardColumnsSchema),
        s: v.optional(TypesNamesSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        h: v.optional(CatTypesCatShardColumnsSchema),
        s: v.optional(TypesNamesSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      v.object({
        ignore_unavailable: v.optional(v.boolean(), false),
        h: v.optional(
          CatTypesCatSnapshotsColumnsSchema,
          'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
        ),
        s: v.optional(TypesNamesSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      v.object({
        repository: TypesNamesSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        h: v.optional(
          CatTypesCatSnapshotsColumnsSchema,
          'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
        ),
        s: v.optional(TypesNamesSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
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
        nodes: v.optional(v.array(v.string())),
        parent_task_id: v.optional(v.string()),
        h: v.optional(CatTypesCatTasksColumnsSchema),
        s: v.optional(TypesNamesSchema),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatTasksTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatTemplatesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        h: v.optional(CatTypesCatTemplatesColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      v.object({
        h: v.optional(CatTypesCatThreadPoolColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      v.object({
        thread_pool_patterns: TypesNamesSchema,
        h: v.optional(CatTypesCatThreadPoolColumnsSchema),
        s: v.optional(TypesNamesSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransforms: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        h: v.optional(
          CatTypesCatTransformColumnsSchema,
          'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
        ),
        s: v.optional(CatTypesCatTransformColumnsSchema),
        size: v.optional(v.number(), 100),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatTransformsTransformsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransformsTransformId: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        h: v.optional(
          CatTypesCatTransformColumnsSchema,
          'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
        ),
        s: v.optional(CatTypesCatTransformColumnsSchema),
        size: v.optional(v.number(), 100),
        format: v.optional(v.string(), 'text'),
        help: v.optional(v.boolean(), false),
        v: v.optional(v.boolean(), false),
        bytes: v.optional(TypesBytesSchema),
        time: v.optional(TypesTimeUnitSchema),
      }),
    )
    .output(v.array(CatTransformsTransformsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
