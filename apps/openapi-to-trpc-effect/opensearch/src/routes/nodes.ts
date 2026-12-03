import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonLevelSchema,
  CommonNameSchema,
  CommonNodeIdsSchema,
  CommonPasswordSchema,
  CommonStringOrStringArraySchema,
  NodesCommonNodesResponseBaseSchema,
  NodesCommonSampleTypeSchema,
  NodesInfoMetricSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesStatsStatsSchema,
  NodesUsageMetricSchema,
  NodesUsageNodeUsageSchema,
} from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesInfoNodeInfoSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdOrMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id_or_metric: Schema.Union([
            CommonNodeIdsSchema,
            Schema.Array(NodesInfoMetricSchema),
          ]),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesInfoNodeInfoSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(NodesInfoMetricSchema),
          node_id: CommonNodeIdsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesInfoNodeInfoSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Array(Schema.String).annotate({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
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
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: CommonNodeIdsSchema,
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          secure_settings_password: Schema.optionalKey(CommonPasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesReloadSecureSettingsNodeReloadResultSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing secure settings reload results.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: CommonNodeIdsSchema,
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(NodesStatsMetricSchema),
          node_id: CommonNodeIdsSchema,
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_metric: Schema.Array(NodesStatsIndexMetricSchema),
          metric: Schema.Array(NodesStatsMetricSchema),
          node_id: CommonNodeIdsSchema,
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: CommonNodeIdsSchema,
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesUsageNodeUsageSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node usage information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(NodesUsageMetricSchema),
          node_id: CommonNodeIdsSchema,
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesUsageNodeUsageSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node usage information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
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
  postNodesReloadSecureSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          secure_settings_password: Schema.optionalKey(CommonPasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesReloadSecureSettingsNodeReloadResultSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing secure settings reload results.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(NodesStatsMetricSchema),
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_metric: Schema.Array(NodesStatsIndexMetricSchema),
          metric: Schema.Array(NodesStatsMetricSchema),
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: Schema.optionalKey(CommonNameSchema),
            nodes: Schema.Record(Schema.String, NodesStatsStatsSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node statistics.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesUsageNodeUsageSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node usage information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(NodesUsageMetricSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema,
            nodes: Schema.Record(Schema.String, NodesUsageNodeUsageSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The response containing node usage information.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotthreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Array(Schema.String).annotate({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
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
  getNodesHotthreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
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
})
