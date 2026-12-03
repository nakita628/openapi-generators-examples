import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        h: CatTypesCatAliasesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        h: CatTypesCatAliasesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      z.object({
        h: CatTypesCatAllocationColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        h: CatTypesCatAllocationColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreaker: t.procedure
    .input(
      z.object({
        h: CatTypesCatCircuitBreakerColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatCircuitBreakerCircuitBreakerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreakerCircuitBreakerPatterns: t.procedure
    .input(
      z.object({
        circuit_breaker_patterns: z.xor([z.string(), z.array(z.string())]),
        h: CatTypesCatCircuitBreakerColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatCircuitBreakerCircuitBreakerRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplates: t.procedure
    .input(
      z.object({
        h: CatTypesCatComponentColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatComponentTemplatesComponentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplatesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        h: CatTypesCatComponentColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatComponentTemplatesComponentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      z.object({
        h: CatTypesCatCountColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCount: t.procedure
    .input(
      z.object({
        h: CatTypesCatCountColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        h: CatTypesCatCountColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCountIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        h: CatTypesCatCountColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.array(CatCountCountRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      z.object({
        fields: TypesFieldsSchema.exactOptional(),
        h: CatTypesCatFieldDataColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      z.object({
        fields: TypesFieldsSchema,
        h: CatTypesCatFieldDataColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      z.object({
        ts: z.boolean().default(true).exactOptional(),
        h: CatTypesCatHealthColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatHealthHealthRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCat: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatIndices: t.procedure
    .input(
      z.object({
        expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        h: CatTypesCatIndicesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        pri: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        h: CatTypesCatIndicesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      z.object({
        h: CatTypesCatMasterColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMasterMasterRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalytics: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(false).exactOptional(),
        h: CatTypesCatDfaColumnsSchema.default('create_time,id,state,type').exactOptional(),
        s: CatTypesCatDfaColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalyticsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        allow_no_match: z.boolean().default(false).exactOptional(),
        h: CatTypesCatDfaColumnsSchema.default('create_time,id,state,type').exactOptional(),
        s: CatTypesCatDfaColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeeds: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatDatafeedColumnsSchema.default(
          'id,state,buckets.count,search.count',
        ).exactOptional(),
        s: CatTypesCatDatafeedColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlDatafeedsDatafeedsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatDatafeedColumnsSchema.default(
          'id,state,buckets.count,search.count',
        ).exactOptional(),
        s: CatTypesCatDatafeedColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlDatafeedsDatafeedsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectors: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatAnomalyDetectorColumnsSchema.default(
          'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
        ).exactOptional(),
        s: CatTypesCatAnomalyDetectorColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlJobsJobsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectorsJobId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatAnomalyDetectorColumnsSchema.default(
          'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
        ).exactOptional(),
        s: CatTypesCatAnomalyDetectorColumnsSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlJobsJobsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModels: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
        s: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlTrainedModelsTrainedModelsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModelsModelId: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        h: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
        s: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatMlTrainedModelsTrainedModelsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      z.object({
        h: CatTypesCatNodeattrsColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodeattrsNodeAttributesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      z.object({
        full_id: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        h: CatTypesCatNodeColumnsSchema.default(
          'ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name',
        ).exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodesNodesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      z.object({
        h: CatTypesCatPendingTasksColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatPendingTasksPendingTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      z.object({
        h: CatTypesCatPluginsColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        include_bootstrap: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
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
        detailed: z.boolean().default(false).exactOptional(),
        index: TypesIndicesSchema.exactOptional(),
        h: CatTypesCatRecoveryColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        active_only: z.boolean().default(false).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        h: CatTypesCatRecoveryColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      z.object({
        h: TypesNamesSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatRepositoriesRepositoriesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      z.object({
        h: CatTypesCatSegmentsColumnsSchema.default(
          'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
        ).exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_closed: z.boolean().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        h: CatTypesCatSegmentsColumnsSchema.default(
          'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
        ).exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_closed: z.boolean().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      z.object({
        h: CatTypesCatShardColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        h: CatTypesCatShardColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      z.object({
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        h: CatTypesCatSnapshotsColumnsSchema.default(
          'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
        ).exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatSnapshotsSnapshotsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      z.object({
        repository: TypesNamesSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        h: CatTypesCatSnapshotsColumnsSchema.default(
          'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
        ).exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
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
        nodes: z.array(z.string()).exactOptional(),
        parent_task_id: z.string().exactOptional(),
        h: CatTypesCatTasksColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatTasksTasksRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      z.object({
        h: CatTypesCatTemplatesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        h: CatTypesCatTemplatesColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      z.object({
        h: CatTypesCatThreadPoolColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      z.object({
        thread_pool_patterns: TypesNamesSchema,
        h: CatTypesCatThreadPoolColumnsSchema.exactOptional(),
        s: TypesNamesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransforms: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        h: CatTypesCatTransformColumnsSchema.default(
          'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
        ).exactOptional(),
        s: CatTypesCatTransformColumnsSchema.exactOptional(),
        size: z.number().default(100).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatTransformsTransformsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransformsTransformId: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        h: CatTypesCatTransformColumnsSchema.default(
          'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
        ).exactOptional(),
        s: CatTypesCatTransformColumnsSchema.exactOptional(),
        size: z.number().default(100).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.boolean().default(false).exactOptional(),
        v: z.boolean().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    )
    .output(z.array(CatTransformsTransformsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
