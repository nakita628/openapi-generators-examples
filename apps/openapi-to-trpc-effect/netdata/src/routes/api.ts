import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AclkStateSchema,
  AgentsSchema,
  AlarmLogEntrySchema,
  AlarmVariablesSchema,
  AlarmsSchema,
  AlarmsValuesSchema,
  ApiSchema,
  BearerProtectionValueSchema,
  ChartSchema,
  ChartSummarySchema,
  ClaimResponseSchema,
  ConfigDefaultResponseSchema,
  ConfigSchemaSchema,
  ConfigTreeSchema,
  ContextSchema,
  ContextSummarySchema,
  Contexts2Schema,
  DataJsonFormats1Schema,
  DataJsonFormats2Schema,
  InfoSchema,
  Jsonwrap1Schema,
  Jsonwrap2Schema,
  MetricCorrelationsSchema,
  NodeFullSchema,
  VersionsSchema,
  Weights2Schema,
  WeightsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Nodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(ApiSchema),
          agents: Schema.optionalKey(AgentsSchema),
          versions: Schema.optionalKey(VersionsSchema),
          nodes: Schema.optionalKey(Schema.Array(NodeFullSchema)),
        }).annotate({
          description: '`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Nodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(ApiSchema),
          agents: Schema.optionalKey(AgentsSchema),
          versions: Schema.optionalKey(VersionsSchema),
          nodes: Schema.optionalKey(Schema.Array(NodeFullSchema)),
        }).annotate({
          description: '`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Contexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Contexts2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Contexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Contexts2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Q: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Contexts2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Q: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Contexts2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Info: t.procedure.output(Schema.toStandardSchemaV1(InfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Charts: t.procedure.output(Schema.toStandardSchemaV1(ChartSummarySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Chart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Contexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'full',
                'all',
                'charts',
                'dimensions',
                'labels',
                'uuids',
                'queue',
                'flags',
                'deleted',
                'deepscan',
                'rfc3339',
              ]),
            ),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Context: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'full',
                'all',
                'charts',
                'dimensions',
                'labels',
                'uuids',
                'queue',
                'flags',
                'deleted',
                'deepscan',
                'rfc3339',
              ]),
            ),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Context: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.String,
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['tree', 'schema', 'get', 'enable', 'disable', 'restart']).pipe(
            Schema.withDecodingDefault(Effect.succeed('tree')),
          ),
          id: Schema.optionalKey(Schema.String),
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(120))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literals(['add', 'test', 'update'])),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(120))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Data: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_by: Schema.Array(
            Schema.Literals([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['dimension']))),
          group_by_label: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          aggregation: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'sum',
            'percentage',
            'extremes',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          tier: Schema.optionalKey(Schema.Number),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          time_resampling: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          format: Schema.Literals([
            'json',
            'json2',
            'jsonp',
            'csv',
            'tsv',
            'tsv-excel',
            'ssv',
            'ssvcomma',
            'datatable',
            'datasource',
            'html',
            'markdown',
            'array',
            'csvjsonarray',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json2'))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              ),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([Jsonwrap2Schema, DataJsonFormats2Schema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Data: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_by: Schema.Array(
            Schema.Literals([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['dimension']))),
          group_by_label: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          aggregation: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'sum',
            'percentage',
            'extremes',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          tier: Schema.optionalKey(Schema.Number),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          time_resampling: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          format: Schema.Literals([
            'json',
            'json2',
            'jsonp',
            'csv',
            'tsv',
            'tsv-excel',
            'ssv',
            'ssvcomma',
            'datatable',
            'datasource',
            'html',
            'markdown',
            'array',
            'csvjsonarray',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json2'))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              ),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([Jsonwrap2Schema, DataJsonFormats2Schema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Data: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Array(Schema.String)),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          tier: Schema.optionalKey(Schema.Number),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          format: Schema.Literals([
            'json',
            'jsonp',
            'csv',
            'tsv',
            'tsv-excel',
            'ssv',
            'ssvcomma',
            'datatable',
            'datasource',
            'html',
            'markdown',
            'array',
            'csvjsonarray',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          gtime: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([Jsonwrap1Schema, DataJsonFormats1Schema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allmetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shell')),
          ),
          filter: Schema.optionalKey(Schema.String),
          variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('no')),
          ),
          timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          names: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          server: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
            Schema.withDecodingDefault(Effect.succeed('average')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BadgeSvg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          alarm: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(Schema.String),
          label_color: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          value_color: Schema.optionalKey(Schema.String),
          text_color_lbl: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          text_color_val: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          multiply: Schema.optionalKey(Schema.Number),
          divide: Schema.optionalKey(Schema.Number),
          scale: Schema.optionalKey(Schema.Number),
          fixed_width_lbl: Schema.optionalKey(Schema.Number),
          fixed_width_val: Schema.optionalKey(Schema.Number),
          points: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          group_options: Schema.optionalKey(Schema.String),
          precision: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('auto'),
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BadgeSvg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          alarm: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(Schema.String),
          label_color: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          value_color: Schema.optionalKey(Schema.String),
          text_color_lbl: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          text_color_val: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'green',
                'brightgreen',
                'yellow',
                'yellowgreen',
                'orange',
                'red',
                'blue',
                'grey',
                'gray',
                'lightgrey',
                'lightgray',
              ]),
              Schema.String,
            ]),
          ),
          multiply: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          divide: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          scale: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          fixed_width_lbl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fixed_width_val: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          points: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          group_options: Schema.optionalKey(Schema.String),
          precision: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('auto'),
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Allmetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shell')),
          ),
          filter: Schema.optionalKey(Schema.String),
          variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('no')),
          ),
          timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          names: Schema.optionalKey(Schema.Literals(['yes', 'no', '1', '0', 'true', 'false'])),
          oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('no')),
          ),
          hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('no')),
          ),
          server: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
            Schema.withDecodingDefault(Effect.succeed('average')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'JSON format output (when format=json)' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Alerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alert: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1000n),
              ),
          ),
          cardinality: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Multi-node alert status information' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertTransitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          scope_contexts: Schema.optionalKey(Schema.String),
          contexts: Schema.optionalKey(Schema.String),
          alert: Schema.optionalKey(Schema.String),
          transition: Schema.optionalKey(Schema.String),
          last: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          anchor_gi: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          f_status: Schema.optionalKey(Schema.String),
          f_type: Schema.optionalKey(Schema.String),
          f_role: Schema.optionalKey(Schema.String),
          f_class: Schema.optionalKey(Schema.String),
          f_component: Schema.optionalKey(Schema.String),
          f_node: Schema.optionalKey(Schema.String),
          f_alert: Schema.optionalKey(Schema.String),
          f_instance: Schema.optionalKey(Schema.String),
          f_context: Schema.optionalKey(Schema.String),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1000n),
              ),
          ),
          cardinality: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description: 'Alert transition history with pagination support',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Alert configuration details' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Variable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.String, variable: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Variable value and calculation trace' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Info: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1000n),
              ),
          ),
          cardinality: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Comprehensive Netdata agent information' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NodeInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1000n),
              ),
          ),
          cardinality: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Chart instances organized by node' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(60)),
          ),
          cardinality: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                hostname: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Node hostname' }),
                ),
                machine_guid: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique node identifier' }),
                ),
                parent: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Hostname of parent node (if any)' }),
                ),
                parent_guid: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Machine GUID of parent node' }),
                ),
                streaming_status: Schema.optionalKey(
                  Schema.Literals(['live', 'stale', 'offline']).annotate({
                    description: 'Current streaming connection status',
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Complete path from this node to root parent',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of nodes with streaming path information' }),
          ),
          omitted: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of nodes omitted due to cardinality limit',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Versions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(60)),
          ),
          cardinality: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                hostname: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Node hostname' }),
                ),
                machine_guid: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique node identifier' }),
                ),
                version: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Netdata agent version string',
                    jsonSchemaExamples: ['v1.40.0'],
                  }),
                ),
                build_info: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Build information and timestamp' }),
                ),
                commit_hash: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Git commit hash of the build' }),
                ),
                protocol_version: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Streaming protocol version supported',
                  }),
                ),
                features: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Feature flags and capabilities',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of version information per node' }),
          ),
          omitted: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of nodes omitted due to cardinality limit',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Progress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The transaction ID being tracked',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['running', 'completed', 'failed', 'cancelled']).annotate({
              description: 'Current status of the function execution',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Completion percentage (0-100)' }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable status message or error description',
            }),
          ),
          done: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of items processed (if applicable)',
            }),
          ),
          all: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of items to process (if applicable)',
            }),
          ),
          eta_seconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Estimated time remaining in seconds (if available)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Function: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(3600),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(60))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Function-specific response data' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Function: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(3600),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(60))),
          body: Schema.Struct({}).annotate({
            description: 'Function-specific parameters (varies by function)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Functions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(60)),
          ),
          cardinality: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                hostname: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Node hostname' }),
                ),
                machine_guid: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique node identifier' }),
                ),
                functions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Function name',
                          jsonSchemaExamples: ['processes'],
                        }),
                      ),
                      plugin: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Plugin providing this function',
                          jsonSchemaExamples: ['apps.plugin'],
                        }),
                      ),
                      description: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Human-readable function description',
                        }),
                      ),
                      parameters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(Schema.String),
                            required: Schema.optionalKey(Schema.Boolean),
                            description: Schema.optionalKey(Schema.String),
                          }),
                        ).annotate({ description: 'Required or optional parameters' }),
                      ),
                    }),
                  ).annotate({ description: 'Functions available on this node' }),
                ),
              }),
            ).annotate({ description: 'Array of nodes with their available functions' }),
          ),
          omitted: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of nodes omitted due to cardinality limit',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
            'tree',
            'get',
            'schema',
            'update',
            'add',
            'remove',
            'enable',
            'disable',
            'test',
            'restart',
            'userconfig',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('tree'))),
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(3600),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(120))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Action-specific response data' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
            'tree',
            'get',
            'schema',
            'update',
            'add',
            'remove',
            'enable',
            'disable',
            'test',
            'restart',
            'userconfig',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('tree'))),
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(3600),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(120))),
          body: Schema.Struct({}).annotate({
            description: 'Configuration-specific data structure',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Settings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Literals(['default', '']).pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            )
            .annotate({ description: 'Current version number (auto-incremented on updates)' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Settings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Literals(['default', '']).pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ),
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            )
            .annotate({ description: 'Current version from GET request' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
          ),
          errorMessage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ machine_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          machine_guid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Node machine GUID' }),
          ),
          hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Node hostname' })),
          streaming_mode: Schema.optionalKey(
            Schema.Literals(['sender', 'receiver', 'both', 'none']).annotate({
              description: 'Streaming mode of this node',
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              connected: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether sender is currently connected to parent',
                }),
              ),
              parent_hostname: Schema.optionalKey(
                Schema.String.annotate({ description: 'Hostname of parent node' }),
              ),
              uptime_seconds: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Connection uptime in seconds',
                }),
              ),
              reconnects: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of reconnection attempts',
                }),
              ),
              bytes_sent: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Total bytes sent' }),
              ),
              bytes_compressed: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Bytes after compression',
                }),
              ),
              compression_ratio: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Compression ratio (original/compressed)' }),
              ),
              buffer_used_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Current send buffer usage',
                }),
              ),
              buffer_max_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Maximum send buffer size',
                }),
              ),
              buffer_used_percentage: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Buffer fill percentage' }),
              ),
              drops: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of dropped metrics due to buffer overflow',
                }),
              ),
            }).annotate({ description: 'Sender (child→parent) streaming information' }),
          ),
          receiver: Schema.optionalKey(
            Schema.Struct({
              children: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    machine_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                    hostname: Schema.optionalKey(Schema.String),
                    connected: Schema.optionalKey(Schema.Boolean),
                    uptime_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    bytes_received: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    replication_lag_seconds: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                  }),
                ).annotate({ description: 'Connected child nodes' }),
              ),
            }).annotate({ description: 'Receiver (parent←children) streaming information' }),
          ),
          protocol_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Streaming protocol version',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3RtcOffer: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sdp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('answer').annotate({
              description: 'SDP message type (always "answer" for responses)',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
              type: 'answer',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Claim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          rooms: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Current bearer protection state after the operation (true = enabled, false = disabled)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerGetToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code (always 200 for success)',
              jsonSchemaExamples: [200],
            }),
          ),
          mg: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Machine GUID of the agent that generated the token',
            }),
          ),
          bearer_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Current bearer protection state (true = enabled, false = disabled)',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Unix timestamp (seconds since epoch) when the token expires',
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Me: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth: Schema.optionalKey(
            Schema.Literals(['cloud', 'bearer', 'god', 'none']).annotate({
              description:
                'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
            }),
          ),
          cloud_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
            }),
          ),
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
            }),
          ),
          access: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'registry',
                'dashboard',
                'data',
                'functions',
                'badges',
                'mgmt',
                'stream',
                'SSL_FORCE',
                'signed_id',
                'sensitive_data',
              ]),
            ).annotate({
              description:
                'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
            }),
          ),
          user_role: Schema.optionalKey(
            Schema.Literals([
              'admin',
              'manager',
              'troubleshooter',
              'observer',
              'member',
              'billing',
              'none',
            ]).annotate({
              description:
                'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Weights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          baseline_after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          baseline_before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tier: Schema.optionalKey(Schema.Number),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Weights2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Alerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          status: Schema.optionalKey(Schema.String),
          alert: Schema.optionalKey(Schema.String),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertTransitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alert: Schema.optionalKey(Schema.String),
          transition: Schema.optionalKey(Schema.String),
          last: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          anchor_gi: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          f_status: Schema.optionalKey(Schema.String),
          f_type: Schema.optionalKey(Schema.String),
          f_role: Schema.optionalKey(Schema.String),
          f_class: Schema.optionalKey(Schema.String),
          f_component: Schema.optionalKey(Schema.String),
          f_node: Schema.optionalKey(Schema.String),
          f_alert: Schema.optionalKey(Schema.String),
          f_instance: Schema.optionalKey(Schema.String),
          f_context: Schema.optionalKey(Schema.String),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Info: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NodeInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Progress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Functions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cardinality_limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RtcOffer: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Claim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          rooms: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Current bearer protection state after the operation (true = enabled, false = disabled)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerGetToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Weights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          baseline_after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          baseline_before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tier: Schema.optionalKey(Schema.Number),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Weights2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Weights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          context: Schema.optionalKey(Schema.String),
          baseline_after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          baseline_before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tier: Schema.optionalKey(Schema.Number),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WeightsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetricCorrelations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          baseline_after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          baseline_before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          after: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-600)),
          ),
          before: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          points: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          tier: Schema.optionalKey(Schema.Number),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          options: Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['seconds', 'jsonwrap']))),
          group: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'median',
            'stddev',
            'sum',
            'incremental-sum',
            'ses',
            'des',
            'cv',
            'percentage-of-samples',
            'countif',
            'percentage-of-time',
            'number-of-flaps',
            'number-of-times',
            'percentile',
            'percentile25',
            'percentile50',
            'percentile75',
            'percentile80',
            'percentile90',
            'percentile95',
            'percentile97',
            'percentile98',
            'percentile99',
            'trimmed-mean',
            'trimmed-mean1',
            'trimmed-mean2',
            'trimmed-mean3',
            'trimmed-mean5',
            'trimmed-mean10',
            'trimmed-mean15',
            'trimmed-mean20',
            'trimmed-mean25',
            'trimmed-median',
            'trimmed-median1',
            'trimmed-median2',
            'trimmed-median3',
            'trimmed-median5',
            'trimmed-median10',
            'trimmed-median15',
            'trimmed-median20',
            'trimmed-median25',
            'ema',
            'extremes',
            'latest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricCorrelationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Function: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Functions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Alarms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlarmsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmsValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlarmsValuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ after: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlarmLogEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          status: Schema.Literals([
            'REMOVED',
            'UNDEFINED',
            'UNINITIALIZED',
            'CLEAR',
            'RAISED',
            'WARNING',
            'CRITICAL',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('RAISED'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('system.cpu'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlarmVariablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ManageHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cmd: Schema.optionalKey(
            Schema.Literals(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST']),
          ),
          alarm: Schema.optionalKey(Schema.String),
          chart: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(Schema.String),
          hosts: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Aclk: t.procedure.output(Schema.toStandardSchemaV1(AclkStateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Variable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.String, variable: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Registry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['hello', 'access', 'delete', 'search', 'switch']),
          machine: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          delete_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          for: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          to: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Response varies by action type' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DbengineStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Struct({}).annotate({ description: 'Statistics for this specific tier' }),
        ).annotate({
          description:
            'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MlInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description: 'Machine learning detection configuration and status',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
