import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          api: ApiSchema.exactOptional(),
          agents: AgentsSchema.exactOptional(),
          versions: VersionsSchema.exactOptional(),
          nodes: z.array(NodeFullSchema).exactOptional(),
        })
        .meta({
          description: '`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Nodes: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          api: ApiSchema.exactOptional(),
          agents: AgentsSchema.exactOptional(),
          versions: VersionsSchema.exactOptional(),
          nodes: z.array(NodeFullSchema).exactOptional(),
        })
        .meta({
          description: '`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Contexts: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Contexts: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Q: t.procedure
    .input(
      z.object({
        q: z.string(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Q: t.procedure
    .input(
      z.object({
        q: z.string(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default([])
          .exactOptional(),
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
    .input(z.object({ chart: z.string().exactOptional() }))
    .output(ChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Contexts: t.procedure
    .input(
      z.object({
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
      }),
    )
    .output(ContextSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Context: t.procedure
    .input(
      z.object({
        context: z.string().exactOptional(),
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Context: t.procedure
    .input(
      z.object({
        context: z.string(),
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure
    .input(
      z.object({
        action: z
          .enum(['tree', 'schema', 'get', 'enable', 'disable', 'restart'])
          .default('tree')
          .exactOptional(),
        id: z.string().exactOptional(),
        path: z.string().default('/').exactOptional(),
        timeout: z.number().default(120).exactOptional(),
      }),
    )
    .output(z.xor([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Config: t.procedure
    .input(
      z.object({
        action: z.enum(['add', 'test', 'update']).exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z.number().default(120).exactOptional(),
      }),
    )
    .output(ConfigDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Data: t.procedure
    .input(
      z.object({
        group_by: z
          .array(
            z.enum([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          )
          .default(['dimension'])
          .exactOptional(),
        group_by_label: z.string().default('').exactOptional(),
        aggregation: z
          .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
          .default('average')
          .exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        points: z.number().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        time_resampling: z.number().default(0).exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json2')
          .exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    )
    .output(z.xor([Jsonwrap2Schema, DataJsonFormats2Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Data: t.procedure
    .input(
      z.object({
        group_by: z
          .array(
            z.enum([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          )
          .default(['dimension'])
          .exactOptional(),
        group_by_label: z.string().default('').exactOptional(),
        aggregation: z
          .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
          .default('average')
          .exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        points: z.number().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        time_resampling: z.number().default(0).exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json2')
          .exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    )
    .output(z.xor([Jsonwrap2Schema, DataJsonFormats2Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Data: t.procedure
    .input(
      z.object({
        chart: z.string().exactOptional(),
        context: z.string().exactOptional(),
        dimension: z.array(z.string()).exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        points: z.number().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json')
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        gtime: z.number().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    )
    .output(z.xor([Jsonwrap1Schema, DataJsonFormats1Schema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allmetrics: t.procedure
    .input(
      z.object({
        format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
        filter: z.string().exactOptional(),
        variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        server: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BadgeSvg: t.procedure
    .input(
      z.object({
        chart: z.string().exactOptional(),
        dimension: z.array(z.string()).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        label: z.string().exactOptional(),
        units: z.string().exactOptional(),
        label_color: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        value_color: z.string().exactOptional(),
        text_color_lbl: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        text_color_val: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        multiply: z.number().exactOptional(),
        divide: z.number().exactOptional(),
        scale: z.number().exactOptional(),
        fixed_width_lbl: z.number().exactOptional(),
        fixed_width_val: z.number().exactOptional(),
        points: z.int().default(1).exactOptional(),
        group_options: z.string().exactOptional(),
        precision: z.int().default(-1).exactOptional(),
        refresh: z.xor([z.literal('auto'), z.int().min(0)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BadgeSvg: t.procedure
    .input(
      z.object({
        chart: z.string().exactOptional(),
        dimension: z.array(z.string()).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        label: z.string().exactOptional(),
        units: z.string().exactOptional(),
        label_color: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        value_color: z.string().exactOptional(),
        text_color_lbl: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        text_color_val: z
          .xor([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        multiply: z.int().default(1).exactOptional(),
        divide: z.int().default(1).exactOptional(),
        scale: z.int().min(100).default(100).exactOptional(),
        fixed_width_lbl: z.int().exactOptional(),
        fixed_width_val: z.int().exactOptional(),
        points: z.int().default(1).exactOptional(),
        group_options: z.string().exactOptional(),
        precision: z.int().default(-1).exactOptional(),
        refresh: z.xor([z.literal('auto'), z.int().min(0)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Allmetrics: t.procedure
    .input(
      z.object({
        format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
        filter: z.string().exactOptional(),
        variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).exactOptional(),
        oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        server: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'JSON format output (when format=json)' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Alerts: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        alert: z.string().exactOptional(),
        status: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1000n))
          .exactOptional(),
        cardinality: z.int().min(1).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Multi-node alert status information' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertTransitions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        scope_contexts: z.string().exactOptional(),
        contexts: z.string().exactOptional(),
        alert: z.string().exactOptional(),
        transition: z.string().exactOptional(),
        last: z.int().min(1).default(1),
        anchor_gi: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        f_status: z.string().exactOptional(),
        f_type: z.string().exactOptional(),
        f_role: z.string().exactOptional(),
        f_class: z.string().exactOptional(),
        f_component: z.string().exactOptional(),
        f_node: z.string().exactOptional(),
        f_alert: z.string().exactOptional(),
        f_instance: z.string().exactOptional(),
        f_context: z.string().exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1000n))
          .exactOptional(),
        cardinality: z.int().min(1).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Alert transition history with pagination support' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertConfig: t.procedure
    .input(z.object({ config: z.uuid() }))
    .output(z.object({}).meta({ description: 'Alert configuration details' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Variable: t.procedure
    .input(z.object({ chart: z.string(), variable: z.string() }))
    .output(z.object({}).meta({ description: 'Variable value and calculation trace' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Info: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1000n))
          .exactOptional(),
        cardinality: z.int().min(1).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Comprehensive Netdata agent information' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NodeInstances: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1000n))
          .exactOptional(),
        cardinality: z.int().min(1).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Chart instances organized by node' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamPath: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
        cardinality: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z
          .array(
            z.object({
              hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
              machine_guid: z
                .string()
                .meta({ description: 'Unique node identifier' })
                .exactOptional(),
              parent: z
                .string()
                .meta({ description: 'Hostname of parent node (if any)' })
                .exactOptional(),
              parent_guid: z
                .string()
                .meta({ description: 'Machine GUID of parent node' })
                .exactOptional(),
              streaming_status: z
                .enum(['live', 'stale', 'offline'])
                .meta({ description: 'Current streaming connection status' })
                .exactOptional(),
              path: z
                .array(z.string())
                .meta({ description: 'Complete path from this node to root parent' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of nodes with streaming path information' })
          .exactOptional(),
        omitted: z
          .int()
          .meta({ description: 'Number of nodes omitted due to cardinality limit' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Versions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
        cardinality: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(
      z.object({
        versions: z
          .array(
            z.object({
              hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
              machine_guid: z
                .string()
                .meta({ description: 'Unique node identifier' })
                .exactOptional(),
              version: z
                .string()
                .meta({ description: 'Netdata agent version string', examples: ['v1.40.0'] })
                .exactOptional(),
              build_info: z
                .string()
                .meta({ description: 'Build information and timestamp' })
                .exactOptional(),
              commit_hash: z
                .string()
                .meta({ description: 'Git commit hash of the build' })
                .exactOptional(),
              protocol_version: z
                .int()
                .meta({ description: 'Streaming protocol version supported' })
                .exactOptional(),
              features: z
                .array(z.string())
                .meta({ description: 'Feature flags and capabilities' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of version information per node' })
          .exactOptional(),
        omitted: z
          .int()
          .meta({ description: 'Number of nodes omitted due to cardinality limit' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Progress: t.procedure
    .input(z.object({ transaction: z.uuid() }))
    .output(
      z.object({
        transaction: z
          .uuid()
          .meta({ description: 'The transaction ID being tracked' })
          .exactOptional(),
        status: z
          .enum(['running', 'completed', 'failed', 'cancelled'])
          .meta({ description: 'Current status of the function execution' })
          .exactOptional(),
        percentage: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Completion percentage (0-100)' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'Human-readable status message or error description' })
          .exactOptional(),
        done: z
          .int()
          .meta({ description: 'Number of items processed (if applicable)' })
          .exactOptional(),
        all: z
          .int()
          .meta({ description: 'Total number of items to process (if applicable)' })
          .exactOptional(),
        eta_seconds: z
          .int()
          .meta({ description: 'Estimated time remaining in seconds (if available)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Function: t.procedure
    .input(
      z.object({
        function: z.string(),
        timeout: z.int().min(1).max(3600).default(60).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Function-specific response data' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Function: t.procedure
    .input(
      z.object({
        function: z.string(),
        timeout: z.int().min(1).max(3600).default(60).exactOptional(),
        body: z
          .object({})
          .meta({ description: 'Function-specific parameters (varies by function)' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Functions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
        cardinality: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z
          .array(
            z.object({
              hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
              machine_guid: z
                .string()
                .meta({ description: 'Unique node identifier' })
                .exactOptional(),
              functions: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Function name', examples: ['processes'] })
                      .exactOptional(),
                    plugin: z
                      .string()
                      .meta({
                        description: 'Plugin providing this function',
                        examples: ['apps.plugin'],
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Human-readable function description' })
                      .exactOptional(),
                    parameters: z
                      .array(
                        z.object({
                          name: z.string().exactOptional(),
                          required: z.boolean().exactOptional(),
                          description: z.string().exactOptional(),
                        }),
                      )
                      .meta({ description: 'Required or optional parameters' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Functions available on this node' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of nodes with their available functions' })
          .exactOptional(),
        omitted: z
          .int()
          .meta({ description: 'Number of nodes omitted due to cardinality limit' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Config: t.procedure
    .input(
      z.object({
        action: z
          .enum([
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
          ])
          .default('tree')
          .exactOptional(),
        path: z.string().default('/').exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z.int().min(10).max(3600).default(120).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Action-specific response data' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Config: t.procedure
    .input(
      z.object({
        action: z
          .enum([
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
          ])
          .default('tree')
          .exactOptional(),
        path: z.string().default('/').exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z.int().min(10).max(3600).default(120).exactOptional(),
        body: z.object({}).meta({ description: 'Configuration-specific data structure' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Settings: t.procedure
    .input(z.object({ file: z.enum(['default', '']).default('default').exactOptional() }))
    .output(
      z.looseObject({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ description: 'Current version number (auto-incremented on updates)' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Settings: t.procedure
    .input(
      z.object({
        file: z.enum(['default', '']).default('default').exactOptional(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ description: 'Current version from GET request' }),
      }),
    )
    .output(
      z.object({
        status: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
        errorMessage: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamInfo: t.procedure
    .input(z.object({ machine_guid: z.uuid().exactOptional() }))
    .output(
      z.object({
        machine_guid: z.uuid().meta({ description: 'Node machine GUID' }).exactOptional(),
        hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
        streaming_mode: z
          .enum(['sender', 'receiver', 'both', 'none'])
          .meta({ description: 'Streaming mode of this node' })
          .exactOptional(),
        sender: z
          .object({
            connected: z
              .boolean()
              .meta({ description: 'Whether sender is currently connected to parent' })
              .exactOptional(),
            parent_hostname: z
              .string()
              .meta({ description: 'Hostname of parent node' })
              .exactOptional(),
            uptime_seconds: z
              .int()
              .meta({ description: 'Connection uptime in seconds' })
              .exactOptional(),
            reconnects: z
              .int()
              .meta({ description: 'Number of reconnection attempts' })
              .exactOptional(),
            bytes_sent: z.int().meta({ description: 'Total bytes sent' }).exactOptional(),
            bytes_compressed: z
              .int()
              .meta({ description: 'Bytes after compression' })
              .exactOptional(),
            compression_ratio: z
              .number()
              .meta({ description: 'Compression ratio (original/compressed)' })
              .exactOptional(),
            buffer_used_bytes: z
              .int()
              .meta({ description: 'Current send buffer usage' })
              .exactOptional(),
            buffer_max_bytes: z
              .int()
              .meta({ description: 'Maximum send buffer size' })
              .exactOptional(),
            buffer_used_percentage: z
              .number()
              .meta({ description: 'Buffer fill percentage' })
              .exactOptional(),
            drops: z
              .int()
              .meta({ description: 'Number of dropped metrics due to buffer overflow' })
              .exactOptional(),
          })
          .meta({ description: 'Sender (child→parent) streaming information' })
          .exactOptional(),
        receiver: z
          .object({
            children: z
              .array(
                z.object({
                  machine_guid: z.uuid().exactOptional(),
                  hostname: z.string().exactOptional(),
                  connected: z.boolean().exactOptional(),
                  uptime_seconds: z.int().exactOptional(),
                  bytes_received: z.int().exactOptional(),
                  replication_lag_seconds: z.int().exactOptional(),
                }),
              )
              .meta({ description: 'Connected child nodes' })
              .exactOptional(),
          })
          .meta({ description: 'Receiver (parent←children) streaming information' })
          .exactOptional(),
        protocol_version: z
          .int()
          .meta({ description: 'Streaming protocol version' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3RtcOffer: t.procedure
    .output(
      z
        .object({
          sdp: z
            .string()
            .meta({
              description:
                'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
            })
            .exactOptional(),
          type: z
            .literal('answer')
            .meta({ description: 'SDP message type (always "answer" for responses)' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
              type: 'answer',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Claim: t.procedure
    .input(
      z.object({
        key: z.uuid().exactOptional(),
        token: z.string().exactOptional(),
        url: z.url().exactOptional(),
        rooms: z.string().exactOptional(),
      }),
    )
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerProtection: t.procedure
    .input(
      z.object({
        bearer_protection: BearerProtectionValueSchema.exactOptional(),
        claim_id: z.string(),
        machine_guid: z.string(),
        node_id: z.uuid(),
      }),
    )
    .output(
      z.object({
        bearer_protection: z
          .boolean()
          .meta({
            description:
              'Current bearer protection state after the operation (true = enabled, false = disabled)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerGetToken: t.procedure
    .input(z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }))
    .output(
      z.object({
        status: z
          .int()
          .meta({ description: 'HTTP status code (always 200 for success)', examples: [200] })
          .exactOptional(),
        mg: z
          .string()
          .meta({ description: 'Machine GUID of the agent that generated the token' })
          .exactOptional(),
        bearer_protection: z
          .boolean()
          .meta({
            description: 'Current bearer protection state (true = enabled, false = disabled)',
          })
          .exactOptional(),
        token: z
          .uuid()
          .meta({
            description:
              'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
          })
          .exactOptional(),
        expiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp (seconds since epoch) when the token expires' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Me: t.procedure
    .output(
      z.object({
        auth: z
          .enum(['cloud', 'bearer', 'god', 'none'])
          .meta({
            description:
              'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
          })
          .exactOptional(),
        cloud_account_id: z
          .uuid()
          .meta({
            description:
              'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
          })
          .exactOptional(),
        client_name: z
          .string()
          .meta({
            description:
              'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
          })
          .exactOptional(),
        access: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
          })
          .exactOptional(),
        user_role: z
          .enum(['admin', 'manager', 'troubleshooter', 'observer', 'member', 'billing', 'none'])
          .meta({
            description:
              'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Weights: t.procedure
    .input(
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        baseline_after: z.int().default(-600).exactOptional(),
        baseline_before: z.int().default(0).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        points: z.number().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        limit: z.int().min(0).exactOptional(),
        cardinality_limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Alerts: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        status: z.string().exactOptional(),
        alert: z.string().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertTransitions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        alert: z.string().exactOptional(),
        transition: z.string().exactOptional(),
        last: z.int().exactOptional(),
        anchor_gi: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        f_status: z.string().exactOptional(),
        f_type: z.string().exactOptional(),
        f_role: z.string().exactOptional(),
        f_class: z.string().exactOptional(),
        f_component: z.string().exactOptional(),
        f_node: z.string().exactOptional(),
        f_alert: z.string().exactOptional(),
        f_instance: z.string().exactOptional(),
        f_context: z.string().exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertConfig: t.procedure.input(z.object({ config: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Info: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NodeInstances: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Progress: t.procedure.input(z.object({ transaction: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Functions: t.procedure
    .input(
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        cardinality_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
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
      z.object({
        key: z.uuid().exactOptional(),
        token: z.string().exactOptional(),
        url: z.url().exactOptional(),
        rooms: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerProtection: t.procedure
    .input(
      z.object({
        bearer_protection: BearerProtectionValueSchema.exactOptional(),
        claim_id: z.string(),
        machine_guid: z.string(),
        node_id: z.uuid(),
      }),
    )
    .output(
      z.object({
        bearer_protection: z
          .boolean()
          .meta({
            description:
              'Current bearer protection state after the operation (true = enabled, false = disabled)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerGetToken: t.procedure
    .input(z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Weights: t.procedure
    .input(
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        baseline_after: z.int().default(-600).exactOptional(),
        baseline_before: z.int().default(0).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        points: z.number().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        limit: z.int().min(0).exactOptional(),
        cardinality_limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Weights: t.procedure
    .input(
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        context: z.string().exactOptional(),
        baseline_after: z.int().default(-600).exactOptional(),
        baseline_before: z.int().default(0).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        points: z.number().default(0).exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        limit: z.int().min(0).exactOptional(),
        cardinality_limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(WeightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetricCorrelations: t.procedure
    .input(
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        baseline_after: z.int().default(-600).exactOptional(),
        baseline_before: z.int().default(0).exactOptional(),
        after: z.int().default(-600).exactOptional(),
        before: z.int().default(0).exactOptional(),
        points: z.number().default(0).exactOptional(),
        tier: z.number().exactOptional(),
        timeout: z.number().default(0).exactOptional(),
        options: z
          .array(
            z.enum([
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
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        limit: z.int().min(0).exactOptional(),
        cardinality_limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(MetricCorrelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Function: t.procedure
    .input(z.object({ function: z.string(), timeout: z.number().default(0).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Functions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Alarms: t.procedure
    .input(z.object({ all: z.boolean().exactOptional(), active: z.boolean().exactOptional() }))
    .output(AlarmsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmsValues: t.procedure
    .input(z.object({ all: z.boolean().exactOptional(), active: z.boolean().exactOptional() }))
    .output(AlarmsValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmLog: t.procedure
    .input(z.object({ after: z.int().exactOptional() }))
    .output(z.array(AlarmLogEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmCount: t.procedure
    .input(
      z.object({
        context: z.string().exactOptional(),
        status: z
          .enum(['REMOVED', 'UNDEFINED', 'UNINITIALIZED', 'CLEAR', 'RAISED', 'WARNING', 'CRITICAL'])
          .default('RAISED')
          .exactOptional(),
      }),
    )
    .output(z.array(z.number()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmVariables: t.procedure
    .input(z.object({ chart: z.string().default('system.cpu') }))
    .output(AlarmVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ManageHealth: t.procedure
    .input(
      z.object({
        cmd: z
          .enum(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        chart: z.string().exactOptional(),
        context: z.string().exactOptional(),
        hosts: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Aclk: t.procedure.output(AclkStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Variable: t.procedure
    .input(z.object({ chart: z.string(), variable: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Registry: t.procedure
    .input(
      z.object({
        action: z.enum(['hello', 'access', 'delete', 'search', 'switch']),
        machine: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        url: z.url().exactOptional(),
        delete_url: z.url().exactOptional(),
        for: z.uuid().exactOptional(),
        to: z.uuid().exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Response varies by action type' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DbengineStats: t.procedure
    .output(
      z
        .record(z.string(), z.object({}).meta({ description: 'Statistics for this specific tier' }))
        .meta({
          description:
            'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MlInfo: t.procedure
    .output(
      z.object({}).meta({ description: 'Machine learning detection configuration and status' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
