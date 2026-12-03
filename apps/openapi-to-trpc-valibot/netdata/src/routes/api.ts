import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            api: ApiSchema,
            agents: AgentsSchema,
            versions: VersionsSchema,
            nodes: v.array(NodeFullSchema),
          }),
        ),
        v.description('`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Nodes: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            api: ApiSchema,
            agents: AgentsSchema,
            versions: VersionsSchema,
            nodes: v.array(NodeFullSchema),
          }),
        ),
        v.description('`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Contexts: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Contexts: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Q: t.procedure
    .input(
      v.object({
        q: v.string(),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Q: t.procedure
    .input(
      v.object({
        q: v.string(),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          [],
        ),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Info: t.procedure.output(InfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Charts: t.procedure.output(ChartSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Chart: t.procedure
    .input(v.partial(v.object({ chart: v.string() })))
    .output(ChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Contexts: t.procedure
    .input(
      v.object({
        dimensions: v.optional(v.string()),
        chart_label_key: v.optional(v.string()),
        chart_labels_filter: v.optional(v.string()),
        options: v.optional(
          v.array(
            v.picklist([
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
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(ContextSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Context: t.procedure
    .input(
      v.object({
        context: v.optional(v.string()),
        dimensions: v.optional(v.string()),
        chart_label_key: v.optional(v.string()),
        chart_labels_filter: v.optional(v.string()),
        options: v.optional(
          v.array(
            v.picklist([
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
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Context: t.procedure
    .input(
      v.object({
        context: v.string(),
        dimensions: v.optional(v.string()),
        chart_label_key: v.optional(v.string()),
        chart_labels_filter: v.optional(v.string()),
        options: v.optional(v.string()),
        after: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure
    .input(
      v.object({
        action: v.optional(
          v.picklist(['tree', 'schema', 'get', 'enable', 'disable', 'restart']),
          'tree',
        ),
        id: v.optional(v.string()),
        path: v.optional(v.string(), '/'),
        timeout: v.optional(v.number(), 120),
      }),
    )
    .output(v.union([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Config: t.procedure
    .input(
      v.object({
        action: v.optional(v.picklist(['add', 'test', 'update'])),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        timeout: v.optional(v.number(), 120),
      }),
    )
    .output(ConfigDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Data: t.procedure
    .input(
      v.object({
        group_by: v.optional(
          v.array(
            v.picklist([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ),
          ['dimension'],
        ),
        group_by_label: v.optional(v.string(), ''),
        aggregation: v.optional(
          v.picklist(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes']),
          'average',
        ),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        scope_instances: v.optional(v.string(), '*'),
        scope_labels: v.optional(v.string(), '*'),
        scope_dimensions: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        instances: v.optional(v.string(), '*'),
        labels: v.optional(v.string(), '*'),
        alerts: v.optional(v.string(), '*'),
        dimensions: v.optional(v.string(), '*'),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        points: v.optional(v.number(), 0),
        tier: v.optional(v.number()),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        time_group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        time_group_options: v.optional(v.string()),
        time_resampling: v.optional(v.number(), 0),
        format: v.optional(
          v.picklist([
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
          ]),
          'json2',
        ),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        timeout: v.optional(v.number(), 0),
        callback: v.optional(v.string()),
        filename: v.optional(v.string()),
        tqx: v.optional(v.string()),
      }),
    )
    .output(v.union([Jsonwrap2Schema, DataJsonFormats2Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Data: t.procedure
    .input(
      v.object({
        group_by: v.optional(
          v.array(
            v.picklist([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ),
          ['dimension'],
        ),
        group_by_label: v.optional(v.string(), ''),
        aggregation: v.optional(
          v.picklist(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes']),
          'average',
        ),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        scope_instances: v.optional(v.string(), '*'),
        scope_labels: v.optional(v.string(), '*'),
        scope_dimensions: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        instances: v.optional(v.string(), '*'),
        labels: v.optional(v.string(), '*'),
        alerts: v.optional(v.string(), '*'),
        dimensions: v.optional(v.string(), '*'),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        points: v.optional(v.number(), 0),
        tier: v.optional(v.number()),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        time_group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        time_group_options: v.optional(v.string()),
        time_resampling: v.optional(v.number(), 0),
        format: v.optional(
          v.picklist([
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
          ]),
          'json2',
        ),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        timeout: v.optional(v.number(), 0),
        callback: v.optional(v.string()),
        filename: v.optional(v.string()),
        tqx: v.optional(v.string()),
      }),
    )
    .output(v.union([Jsonwrap2Schema, DataJsonFormats2Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Data: t.procedure
    .input(
      v.object({
        chart: v.optional(v.string()),
        context: v.optional(v.string()),
        dimension: v.optional(v.array(v.string())),
        chart_label_key: v.optional(v.string()),
        chart_labels_filter: v.optional(v.string()),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        points: v.optional(v.number(), 0),
        tier: v.optional(v.number()),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        format: v.optional(
          v.picklist([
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
          ]),
          'json',
        ),
        group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        group_options: v.optional(v.string()),
        gtime: v.optional(v.number(), 0),
        timeout: v.optional(v.number(), 0),
        callback: v.optional(v.string()),
        filename: v.optional(v.string()),
        tqx: v.optional(v.string()),
      }),
    )
    .output(v.union([Jsonwrap1Schema, DataJsonFormats1Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allmetrics: t.procedure
    .input(
      v.object({
        format: v.optional(
          v.picklist(['shell', 'prometheus', 'prometheus_all_hosts', 'json']),
          'shell',
        ),
        filter: v.optional(v.string()),
        variables: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
        timestamps: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
        names: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
        oldunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
        hideunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
        server: v.optional(v.string()),
        prefix: v.optional(v.string()),
        data: v.optional(v.picklist(['as-collected', 'average', 'sum']), 'average'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BadgeSvg: t.procedure
    .input(
      v.object({
        chart: v.optional(v.string()),
        dimension: v.optional(v.array(v.string())),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        alarm: v.optional(v.string()),
        label: v.optional(v.string()),
        units: v.optional(v.string()),
        label_color: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        value_color: v.optional(v.string()),
        text_color_lbl: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        text_color_val: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        multiply: v.optional(v.number()),
        divide: v.optional(v.number()),
        scale: v.optional(v.number()),
        fixed_width_lbl: v.optional(v.number()),
        fixed_width_val: v.optional(v.number()),
        points: v.optional(v.pipe(v.number(), v.integer()), 1),
        group_options: v.optional(v.string()),
        precision: v.optional(v.pipe(v.number(), v.integer()), -1),
        refresh: v.optional(
          v.union([v.literal('auto'), v.pipe(v.number(), v.integer(), v.minValue(0))]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BadgeSvg: t.procedure
    .input(
      v.object({
        chart: v.optional(v.string()),
        dimension: v.optional(v.array(v.string())),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        alarm: v.optional(v.string()),
        label: v.optional(v.string()),
        units: v.optional(v.string()),
        label_color: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        value_color: v.optional(v.string()),
        text_color_lbl: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        text_color_val: v.optional(
          v.union([
            v.picklist([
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
            v.string(),
          ]),
        ),
        multiply: v.optional(v.pipe(v.number(), v.integer()), 1),
        divide: v.optional(v.pipe(v.number(), v.integer()), 1),
        scale: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100)), 100),
        fixed_width_lbl: v.optional(v.pipe(v.number(), v.integer())),
        fixed_width_val: v.optional(v.pipe(v.number(), v.integer())),
        points: v.optional(v.pipe(v.number(), v.integer()), 1),
        group_options: v.optional(v.string()),
        precision: v.optional(v.pipe(v.number(), v.integer()), -1),
        refresh: v.optional(
          v.union([v.literal('auto'), v.pipe(v.number(), v.integer(), v.minValue(0))]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Allmetrics: t.procedure
    .input(
      v.object({
        format: v.optional(
          v.picklist(['shell', 'prometheus', 'prometheus_all_hosts', 'json']),
          'shell',
        ),
        filter: v.optional(v.string()),
        variables: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
        timestamps: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
        names: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false'])),
        oldunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
        hideunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
        server: v.optional(v.string()),
        prefix: v.optional(v.string()),
        data: v.optional(v.picklist(['as-collected', 'average', 'sum']), 'average'),
      }),
    )
    .output(v.pipe(v.object({}), v.description('JSON format output (when format=json)')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Alerts: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        alert: v.optional(v.string()),
        status: v.optional(v.string()),
        options: v.optional(v.string()),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1000n),
          ),
        ),
        cardinality: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Multi-node alert status information')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertTransitions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string()),
        nodes: v.optional(v.string()),
        scope_contexts: v.optional(v.string()),
        contexts: v.optional(v.string()),
        alert: v.optional(v.string()),
        transition: v.optional(v.string()),
        last: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        anchor_gi: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        f_status: v.optional(v.string()),
        f_type: v.optional(v.string()),
        f_role: v.optional(v.string()),
        f_class: v.optional(v.string()),
        f_component: v.optional(v.string()),
        f_node: v.optional(v.string()),
        f_alert: v.optional(v.string()),
        f_instance: v.optional(v.string()),
        f_context: v.optional(v.string()),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1000n),
          ),
        ),
        cardinality: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Alert transition history with pagination support')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertConfig: t.procedure
    .input(
      v.object({
        config: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Alert configuration details')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Variable: t.procedure
    .input(v.object({ chart: v.string(), variable: v.string() }))
    .output(v.pipe(v.object({}), v.description('Variable value and calculation trace')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Info: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string()),
        nodes: v.optional(v.string()),
        options: v.optional(v.string()),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1000n),
          ),
        ),
        cardinality: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Comprehensive Netdata agent information')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NodeInstances: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string()),
        nodes: v.optional(v.string()),
        options: v.optional(v.string()),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1000n),
          ),
        ),
        cardinality: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Chart instances organized by node')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamPath: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
        cardinality: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          1000,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          nodes: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hostname: v.pipe(v.string(), v.description('Node hostname')),
                  machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
                  parent: v.pipe(v.string(), v.description('Hostname of parent node (if any)')),
                  parent_guid: v.pipe(v.string(), v.description('Machine GUID of parent node')),
                  streaming_status: v.pipe(
                    v.picklist(['live', 'stale', 'offline']),
                    v.description('Current streaming connection status'),
                  ),
                  path: v.pipe(
                    v.array(v.string()),
                    v.description('Complete path from this node to root parent'),
                  ),
                }),
              ),
            ),
            v.description('Array of nodes with streaming path information'),
          ),
          omitted: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of nodes omitted due to cardinality limit'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Versions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
        cardinality: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          1000,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          versions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hostname: v.pipe(v.string(), v.description('Node hostname')),
                  machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
                  version: v.pipe(
                    v.string(),
                    v.description('Netdata agent version string'),
                    v.metadata({ examples: ['v1.40.0'] }),
                  ),
                  build_info: v.pipe(v.string(), v.description('Build information and timestamp')),
                  commit_hash: v.pipe(v.string(), v.description('Git commit hash of the build')),
                  protocol_version: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Streaming protocol version supported'),
                  ),
                  features: v.pipe(
                    v.array(v.string()),
                    v.description('Feature flags and capabilities'),
                  ),
                }),
              ),
            ),
            v.description('Array of version information per node'),
          ),
          omitted: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of nodes omitted due to cardinality limit'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Progress: t.procedure
    .input(
      v.object({
        transaction: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          transaction: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The transaction ID being tracked'),
          ),
          status: v.pipe(
            v.picklist(['running', 'completed', 'failed', 'cancelled']),
            v.description('Current status of the function execution'),
          ),
          percentage: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description('Completion percentage (0-100)'),
          ),
          message: v.pipe(
            v.string(),
            v.description('Human-readable status message or error description'),
          ),
          done: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of items processed (if applicable)'),
          ),
          all: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of items to process (if applicable)'),
          ),
          eta_seconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Estimated time remaining in seconds (if available)'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Function: t.procedure
    .input(
      v.object({
        function: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)), 60),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Function-specific response data')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Function: t.procedure
    .input(
      v.object({
        function: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)), 60),
        body: v.pipe(
          v.object({}),
          v.description('Function-specific parameters (varies by function)'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Functions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
        cardinality: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          1000,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          nodes: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hostname: v.pipe(v.string(), v.description('Node hostname')),
                  machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
                  functions: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('Function name'),
                            v.metadata({ examples: ['processes'] }),
                          ),
                          plugin: v.pipe(
                            v.string(),
                            v.description('Plugin providing this function'),
                            v.metadata({ examples: ['apps.plugin'] }),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Human-readable function description'),
                          ),
                          parameters: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  name: v.string(),
                                  required: v.boolean(),
                                  description: v.string(),
                                }),
                              ),
                            ),
                            v.description('Required or optional parameters'),
                          ),
                        }),
                      ),
                    ),
                    v.description('Functions available on this node'),
                  ),
                }),
              ),
            ),
            v.description('Array of nodes with their available functions'),
          ),
          omitted: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of nodes omitted due to cardinality limit'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Config: t.procedure
    .input(
      v.object({
        action: v.optional(
          v.picklist([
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
          ]),
          'tree',
        ),
        path: v.optional(v.string(), '/'),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 120),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Action-specific response data')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Config: t.procedure
    .input(
      v.object({
        action: v.optional(
          v.picklist([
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
          ]),
          'tree',
        ),
        path: v.optional(v.string(), '/'),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 120),
        body: v.pipe(v.object({}), v.description('Configuration-specific data structure')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Settings: t.procedure
    .input(v.object({ file: v.optional(v.picklist(['default', '']), 'default') }))
    .output(
      v.looseObject({
        version: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('Current version number (auto-incremented on updates)'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Settings: t.procedure
    .input(
      v.object({
        file: v.optional(v.picklist(['default', '']), 'default'),
        version: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('Current version from GET request'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          errorMessage: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamInfo: t.procedure
    .input(
      v.partial(
        v.object({
          machine_guid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          machine_guid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Node machine GUID'),
          ),
          hostname: v.pipe(v.string(), v.description('Node hostname')),
          streaming_mode: v.pipe(
            v.picklist(['sender', 'receiver', 'both', 'none']),
            v.description('Streaming mode of this node'),
          ),
          sender: v.pipe(
            v.partial(
              v.object({
                connected: v.pipe(
                  v.boolean(),
                  v.description('Whether sender is currently connected to parent'),
                ),
                parent_hostname: v.pipe(v.string(), v.description('Hostname of parent node')),
                uptime_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Connection uptime in seconds'),
                ),
                reconnects: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of reconnection attempts'),
                ),
                bytes_sent: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total bytes sent'),
                ),
                bytes_compressed: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Bytes after compression'),
                ),
                compression_ratio: v.pipe(
                  v.number(),
                  v.description('Compression ratio (original/compressed)'),
                ),
                buffer_used_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Current send buffer usage'),
                ),
                buffer_max_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Maximum send buffer size'),
                ),
                buffer_used_percentage: v.pipe(v.number(), v.description('Buffer fill percentage')),
                drops: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of dropped metrics due to buffer overflow'),
                ),
              }),
            ),
            v.description('Sender (child→parent) streaming information'),
          ),
          receiver: v.pipe(
            v.partial(
              v.object({
                children: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        machine_guid: v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        hostname: v.string(),
                        connected: v.boolean(),
                        uptime_seconds: v.pipe(v.number(), v.integer()),
                        bytes_received: v.pipe(v.number(), v.integer()),
                        replication_lag_seconds: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  ),
                  v.description('Connected child nodes'),
                ),
              }),
            ),
            v.description('Receiver (parent←children) streaming information'),
          ),
          protocol_version: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Streaming protocol version'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3RtcOffer: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            sdp: v.pipe(
              v.string(),
              v.description(
                'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
              ),
            ),
            type: v.pipe(
              v.literal('answer'),
              v.description('SDP message type (always "answer" for responses)'),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          token: v.string(),
          url: v.pipe(v.string(), v.url()),
          rooms: v.string(),
        }),
      ),
    )
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerProtection: t.procedure
    .input(
      v.object({
        bearer_protection: v.optional(BearerProtectionValueSchema),
        claim_id: v.string(),
        machine_guid: v.string(),
        node_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          bearer_protection: v.pipe(
            v.boolean(),
            v.description(
              'Current bearer protection state after the operation (true = enabled, false = disabled)',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerGetToken: t.procedure
    .input(
      v.object({
        claim_id: v.string(),
        machine_guid: v.string(),
        node_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP status code (always 200 for success)'),
            v.metadata({ examples: [200] }),
          ),
          mg: v.pipe(
            v.string(),
            v.description('Machine GUID of the agent that generated the token'),
          ),
          bearer_protection: v.pipe(
            v.boolean(),
            v.description('Current bearer protection state (true = enabled, false = disabled)'),
          ),
          token: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
            ),
          ),
          expiration: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp (seconds since epoch) when the token expires'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Me: t.procedure
    .output(
      v.partial(
        v.object({
          auth: v.pipe(
            v.picklist(['cloud', 'bearer', 'god', 'none']),
            v.description(
              'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
            ),
          ),
          cloud_account_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
            ),
          ),
          client_name: v.pipe(
            v.string(),
            v.description(
              'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
            ),
          ),
          access: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
            ),
          ),
          user_role: v.pipe(
            v.picklist([
              'admin',
              'manager',
              'troubleshooter',
              'observer',
              'member',
              'billing',
              'none',
            ]),
            v.description(
              'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Weights: t.procedure
    .input(
      v.object({
        method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        scope_instances: v.optional(v.string(), '*'),
        scope_labels: v.optional(v.string(), '*'),
        scope_dimensions: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        instances: v.optional(v.string(), '*'),
        labels: v.optional(v.string(), '*'),
        alerts: v.optional(v.string(), '*'),
        dimensions: v.optional(v.string(), '*'),
        baseline_after: v.optional(v.pipe(v.number(), v.integer()), -600),
        baseline_before: v.optional(v.pipe(v.number(), v.integer()), 0),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        tier: v.optional(v.number()),
        points: v.optional(v.number(), 0),
        timeout: v.optional(v.number(), 0),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        time_group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        time_group_options: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        cardinality_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Alerts: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        status: v.optional(v.string()),
        alert: v.optional(v.string()),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertTransitions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        alert: v.optional(v.string()),
        transition: v.optional(v.string()),
        last: v.optional(v.pipe(v.number(), v.integer())),
        anchor_gi: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        f_status: v.optional(v.string()),
        f_type: v.optional(v.string()),
        f_role: v.optional(v.string()),
        f_class: v.optional(v.string()),
        f_component: v.optional(v.string()),
        f_node: v.optional(v.string()),
        f_alert: v.optional(v.string()),
        f_instance: v.optional(v.string()),
        f_context: v.optional(v.string()),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertConfig: t.procedure
    .input(
      v.object({
        config: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Info: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NodeInstances: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Progress: t.procedure
    .input(
      v.object({
        transaction: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Functions: t.procedure
    .input(
      v.object({
        scope_nodes: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        timeout: v.optional(v.number(), 0),
        cardinality_limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10000n,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RtcOffer: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Claim: t.procedure
    .input(
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          token: v.string(),
          url: v.pipe(v.string(), v.url()),
          rooms: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerProtection: t.procedure
    .input(
      v.object({
        bearer_protection: v.optional(BearerProtectionValueSchema),
        claim_id: v.string(),
        machine_guid: v.string(),
        node_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          bearer_protection: v.pipe(
            v.boolean(),
            v.description(
              'Current bearer protection state after the operation (true = enabled, false = disabled)',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerGetToken: t.procedure
    .input(
      v.object({
        claim_id: v.string(),
        machine_guid: v.string(),
        node_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Weights: t.procedure
    .input(
      v.object({
        method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
        scope_nodes: v.optional(v.string(), '*'),
        scope_contexts: v.optional(v.string(), '*'),
        scope_instances: v.optional(v.string(), '*'),
        scope_labels: v.optional(v.string(), '*'),
        scope_dimensions: v.optional(v.string(), '*'),
        nodes: v.optional(v.string(), '*'),
        contexts: v.optional(v.string(), '*'),
        instances: v.optional(v.string(), '*'),
        labels: v.optional(v.string(), '*'),
        alerts: v.optional(v.string(), '*'),
        dimensions: v.optional(v.string(), '*'),
        baseline_after: v.optional(v.pipe(v.number(), v.integer()), -600),
        baseline_before: v.optional(v.pipe(v.number(), v.integer()), 0),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        tier: v.optional(v.number()),
        points: v.optional(v.number(), 0),
        timeout: v.optional(v.number(), 0),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        time_group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        time_group_options: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        cardinality_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Weights: t.procedure
    .input(
      v.object({
        method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
        context: v.optional(v.string()),
        baseline_after: v.optional(v.pipe(v.number(), v.integer()), -600),
        baseline_before: v.optional(v.pipe(v.number(), v.integer()), 0),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        tier: v.optional(v.number()),
        points: v.optional(v.number(), 0),
        timeout: v.optional(v.number(), 0),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        group_options: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        cardinality_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(WeightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetricCorrelations: t.procedure
    .input(
      v.object({
        method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
        baseline_after: v.optional(v.pipe(v.number(), v.integer()), -600),
        baseline_before: v.optional(v.pipe(v.number(), v.integer()), 0),
        after: v.optional(v.pipe(v.number(), v.integer()), -600),
        before: v.optional(v.pipe(v.number(), v.integer()), 0),
        points: v.optional(v.number(), 0),
        tier: v.optional(v.number()),
        timeout: v.optional(v.number(), 0),
        options: v.optional(
          v.array(
            v.picklist([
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
          ),
          ['seconds', 'jsonwrap'],
        ),
        group: v.optional(
          v.picklist([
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
          ]),
          'average',
        ),
        group_options: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        cardinality_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(MetricCorrelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Function: t.procedure
    .input(v.object({ function: v.string(), timeout: v.optional(v.number(), 0) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Functions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Alarms: t.procedure
    .input(v.partial(v.object({ all: v.boolean(), active: v.boolean() })))
    .output(AlarmsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmsValues: t.procedure
    .input(v.partial(v.object({ all: v.boolean(), active: v.boolean() })))
    .output(AlarmsValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmLog: t.procedure
    .input(v.partial(v.object({ after: v.pipe(v.number(), v.integer()) })))
    .output(v.array(AlarmLogEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmCount: t.procedure
    .input(
      v.object({
        context: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'REMOVED',
            'UNDEFINED',
            'UNINITIALIZED',
            'CLEAR',
            'RAISED',
            'WARNING',
            'CRITICAL',
          ]),
          'RAISED',
        ),
      }),
    )
    .output(v.array(v.number()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmVariables: t.procedure
    .input(v.object({ chart: v.optional(v.string(), 'system.cpu') }))
    .output(AlarmVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ManageHealth: t.procedure
    .input(
      v.partial(
        v.object({
          cmd: v.picklist(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST']),
          alarm: v.string(),
          chart: v.string(),
          context: v.string(),
          hosts: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Aclk: t.procedure.output(AclkStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Variable: t.procedure
    .input(v.object({ chart: v.string(), variable: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Registry: t.procedure
    .input(
      v.object({
        action: v.picklist(['hello', 'access', 'delete', 'search', 'switch']),
        machine: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        url: v.optional(v.pipe(v.string(), v.url())),
        delete_url: v.optional(v.pipe(v.string(), v.url())),
        for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Response varies by action type')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DbengineStats: t.procedure
    .output(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.object({}), v.description('Statistics for this specific tier')),
        ),
        v.description(
          'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MlInfo: t.procedure
    .output(
      v.pipe(v.object({}), v.description('Machine learning detection configuration and status')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
