import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatAliasesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatAliasesAliasesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          h: Schema.optionalKey(CatTypesCatAliasesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatAliasesAliasesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatAllocationColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatAllocationAllocationRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          h: Schema.optionalKey(CatTypesCatAllocationColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatAllocationAllocationRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreaker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatCircuitBreakerColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCircuitBreakerCircuitBreakerRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreakerCircuitBreakerPatterns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          circuit_breaker_patterns: Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          h: Schema.optionalKey(CatTypesCatCircuitBreakerColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCircuitBreakerCircuitBreakerRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatComponentColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatComponentTemplatesComponentTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplatesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          h: Schema.optionalKey(CatTypesCatComponentColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatComponentTemplatesComponentTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatCountColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatCountColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          h: Schema.optionalKey(CatTypesCatCountColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCountIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          h: Schema.optionalKey(CatTypesCatCountColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(TypesFieldsSchema),
          h: Schema.optionalKey(CatTypesCatFieldDataColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatFielddataFielddataRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: TypesFieldsSchema,
          h: Schema.optionalKey(CatTypesCatFieldDataColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatFielddataFielddataRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: Schema.optionalKey(CatTypesCatHealthColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatHealthHealthRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCat: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open,closed')),
          ),
          health: Schema.optionalKey(TypesHealthStatusSchema),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          h: Schema.optionalKey(CatTypesCatIndicesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatIndicesIndicesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open,closed')),
          ),
          health: Schema.optionalKey(TypesHealthStatusSchema),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          h: Schema.optionalKey(CatTypesCatIndicesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatIndicesIndicesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatMasterColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMasterMasterRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          h: CatTypesCatDfaColumnsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('create_time,id,state,type')),
          ),
          s: Schema.optionalKey(CatTypesCatDfaColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          h: CatTypesCatDfaColumnsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('create_time,id,state,type')),
          ),
          s: Schema.optionalKey(CatTypesCatDfaColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: CatTypesCatDatafeedColumnsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,state,buckets.count,search.count')),
          ),
          s: Schema.optionalKey(CatTypesCatDatafeedColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlDatafeedsDatafeedsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: CatTypesCatDatafeedColumnsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,state,buckets.count,search.count')),
          ),
          s: Schema.optionalKey(CatTypesCatDatafeedColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlDatafeedsDatafeedsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: CatTypesCatAnomalyDetectorColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
              ),
            ),
          ),
          s: Schema.optionalKey(CatTypesCatAnomalyDetectorColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlJobsJobsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectorsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: CatTypesCatAnomalyDetectorColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
              ),
            ),
          ),
          s: Schema.optionalKey(CatTypesCatAnomalyDetectorColumnsSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlJobsJobsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: Schema.optionalKey(CatTypesCatTrainedModelsColumnsSchema),
          s: Schema.optionalKey(CatTypesCatTrainedModelsColumnsSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlTrainedModelsTrainedModelsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          h: Schema.optionalKey(CatTypesCatTrainedModelsColumnsSchema),
          s: Schema.optionalKey(CatTypesCatTrainedModelsColumnsSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMlTrainedModelsTrainedModelsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatNodeattrsColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatNodeattrsNodeAttributesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          h: CatTypesCatNodeColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name',
              ),
            ),
          ),
          s: Schema.optionalKey(TypesNamesSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatNodesNodesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatPendingTasksColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatPendingTasksPendingTasksRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatPluginsColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          include_bootstrap: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatPluginsPluginsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          index: Schema.optionalKey(TypesIndicesSchema),
          h: Schema.optionalKey(CatTypesCatRecoveryColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatRecoveryRecoveryRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          h: Schema.optionalKey(CatTypesCatRecoveryColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatRecoveryRecoveryRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(TypesNamesSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatRepositoriesRepositoriesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: CatTypesCatSegmentsColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
              ),
            ),
          ),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_closed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSegmentsSegmentsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          h: CatTypesCatSegmentsColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
              ),
            ),
          ),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_closed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSegmentsSegmentsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatShardColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatShardsShardsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          h: Schema.optionalKey(CatTypesCatShardColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatShardsShardsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          h: CatTypesCatSnapshotsColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
              ),
            ),
          ),
          s: Schema.optionalKey(TypesNamesSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSnapshotsSnapshotsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNamesSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          h: CatTypesCatSnapshotsColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
              ),
            ),
          ),
          s: Schema.optionalKey(TypesNamesSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSnapshotsSnapshotsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.Array(Schema.String)),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nodes: Schema.optionalKey(Schema.Array(Schema.String)),
          parent_task_id: Schema.optionalKey(Schema.String),
          h: Schema.optionalKey(CatTypesCatTasksColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatTasksTasksRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatTemplatesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatTemplatesTemplatesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          h: Schema.optionalKey(CatTypesCatTemplatesColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatTemplatesTemplatesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          h: Schema.optionalKey(CatTypesCatThreadPoolColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatThreadPoolThreadPoolRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thread_pool_patterns: TypesNamesSchema,
          h: Schema.optionalKey(CatTypesCatThreadPoolColumnsSchema),
          s: Schema.optionalKey(TypesNamesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatThreadPoolThreadPoolRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransforms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          h: CatTypesCatTransformColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
              ),
            ),
          ),
          s: Schema.optionalKey(CatTypesCatTransformColumnsSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatTransformsTransformsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransformsTransformId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          h: CatTypesCatTransformColumnsSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
              ),
            ),
          ),
          s: Schema.optionalKey(CatTypesCatTransformColumnsSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(TypesBytesSchema),
          time: Schema.optionalKey(TypesTimeUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatTransformsTransformsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
