import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          name: CommonNamesSchema,
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          node_id: CommonNodeIdsSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatAllocationAllocationRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatClusterManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatClusterManagerClusterManagerRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatCountCountRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          fields: CommonFieldsSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          ts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatHealthHealthRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          health: Schema.optionalKey(CommonHealthStatusSchema),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndicesSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          health: Schema.optionalKey(CommonHealthStatusSchema),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatMasterMasterRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          full_id: CommonStringifiedBooleanSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatPendingTasksPendingTasksRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          pit_id: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSegmentsSegmentsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPitSegmentsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatSegmentsSegmentsRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          index: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            }),
          ),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatRepositoriesRepositoriesRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          }),
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
            }),
          ),
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          completed_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          }),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'When `true`, the response includes additional metrics for each stage of a segment replication event.',
            },
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          ignore_throttled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
            }),
          ),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the specified concrete indexes should be ignored when missing or closed.',
            }),
          ),
          index: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            }),
          ),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          shards: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of shards to display.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(CatSegmentReplicationSegmentReplicationRecordSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentReplicationIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
          active_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          }),
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
            }),
          ),
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          completed_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          }),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'When `true`, the response includes additional metrics for each stage of a segment replication event.',
            },
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          ignore_throttled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
            }),
          ),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the specified concrete indexes should be ignored when missing or closed.',
            }),
          ),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          shards: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of shards to display.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(CatSegmentReplicationSegmentReplicationRecordSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndicesSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndicesSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          repository: CommonNamesSchema,
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          repository: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          nodes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
            }),
          ),
          parent_task_id: Schema.optionalKey(Schema.String),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The multiplier in which to display values.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          thread_pool_patterns: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Returns help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The multiplier in which to display values.',
            }),
          ),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Enables verbose mode, which displays column headers.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatThreadPoolThreadPoolRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
