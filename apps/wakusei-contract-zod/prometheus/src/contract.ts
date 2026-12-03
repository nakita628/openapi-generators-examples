import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AlertmanagersOutputBodySchema,
  AlertsOutputBodySchema,
  CleanTombstonesOutputBodySchema,
  DeleteSeriesOutputBodySchema,
  FeaturesOutputBodySchema,
  FormatQueryOutputBodySchema,
  LabelValuesOutputBodySchema,
  LabelsOutputBodySchema,
  MetadataOutputBodySchema,
  NotificationsOutputBodySchema,
  ParseQueryOutputBodySchema,
  QueryCostOutputBodySchema,
  QueryExemplarsOutputBodySchema,
  QueryOutputBodySchema,
  QueryRangeOutputBodySchema,
  RulesOutputBodySchema,
  ScrapePoolConfigOutputBodySchema,
  ScrapePoolsOutputBodySchema,
  SeriesOutputBodySchema,
  SnapshotOutputBodySchema,
  StatusBuildInfoOutputBodySchema,
  StatusConfigOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusWALReplayOutputBodySchema,
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from './components'

export const contract = {
  getQuery: oc
    .route({
      method: 'GET',
      path: '/query',
      tags: ['query'],
      summary: 'Evaluate an instant query',
      successDescription: 'Query executed successfully.',
    })
    .input(
      z.object({
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        time: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
        timeout: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.stringbool().exactOptional(),
        max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_query_duration: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
      }),
    )
    .output(QueryOutputBodySchema),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['query'],
      summary: 'Evaluate an instant query',
      successDescription: 'Instant query executed successfully.',
    })
    .output(QueryOutputBodySchema),
  getQueryRange: oc
    .route({
      method: 'GET',
      path: '/query_range',
      tags: ['query'],
      summary: 'Evaluate a range query',
      successDescription: 'Range query executed successfully.',
    })
    .input(
      z.object({
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        step: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' }),
        query: z.string(),
        timeout: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.stringbool().exactOptional(),
        max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_query_duration: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
      }),
    )
    .output(QueryRangeOutputBodySchema),
  postQueryRange: oc
    .route({
      method: 'POST',
      path: '/query_range',
      tags: ['query'],
      summary: 'Evaluate a range query',
      successDescription: 'Range query executed successfully.',
    })
    .output(QueryRangeOutputBodySchema),
  getQueryCost: oc
    .route({
      method: 'GET',
      path: '/query_cost',
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      successDescription: 'Query cost estimated successfully.',
    })
    .input(
      z.object({
        time: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
        timeout: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.stringbool().exactOptional(),
        max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_query_duration: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
      }),
    )
    .output(QueryCostOutputBodySchema),
  postQueryCost: oc
    .route({
      method: 'POST',
      path: '/query_cost',
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      successDescription: 'Query cost estimated successfully.',
    })
    .output(QueryCostOutputBodySchema),
  getQueryRangeCost: oc
    .route({
      method: 'GET',
      path: '/query_range_cost',
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      successDescription: 'Range query cost estimated successfully.',
    })
    .input(
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        step: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' }),
        query: z.string(),
        timeout: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.stringbool().exactOptional(),
        max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_query_duration: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
      }),
    )
    .output(QueryCostOutputBodySchema),
  postQueryRangeCost: oc
    .route({
      method: 'POST',
      path: '/query_range_cost',
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      successDescription: 'Range query cost estimated successfully.',
    })
    .output(QueryCostOutputBodySchema),
  getQueryExemplars: oc
    .route({
      method: 'GET',
      path: '/query_exemplars',
      tags: ['query'],
      summary: 'Query exemplars',
      successDescription: 'Exemplars retrieved successfully.',
    })
    .input(
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
      }),
    )
    .output(QueryExemplarsOutputBodySchema),
  postQueryExemplars: oc
    .route({
      method: 'POST',
      path: '/query_exemplars',
      tags: ['query'],
      summary: 'Query exemplars',
      successDescription: 'Exemplars query completed successfully.',
    })
    .output(QueryExemplarsOutputBodySchema),
  getFormatQuery: oc
    .route({
      method: 'GET',
      path: '/format_query',
      tags: ['query'],
      summary: 'Format a PromQL query',
      successDescription: 'Query formatted successfully.',
    })
    .input(z.object({ query: z.string() }))
    .output(FormatQueryOutputBodySchema),
  postFormatQuery: oc
    .route({
      method: 'POST',
      path: '/format_query',
      tags: ['query'],
      summary: 'Format a PromQL query',
      successDescription: 'Query formatting completed successfully.',
    })
    .output(FormatQueryOutputBodySchema),
  getParseQuery: oc
    .route({
      method: 'GET',
      path: '/parse_query',
      tags: ['query'],
      summary: 'Parse a PromQL query',
      successDescription: 'Query parsed successfully.',
    })
    .input(z.object({ query: z.string() }))
    .output(ParseQueryOutputBodySchema),
  postParseQuery: oc
    .route({
      method: 'POST',
      path: '/parse_query',
      tags: ['query'],
      summary: 'Parse a PromQL query',
      successDescription: 'Query parsed successfully via POST.',
    })
    .output(ParseQueryOutputBodySchema),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels',
      tags: ['labels'],
      summary: 'Get label names',
      successDescription: 'Label names retrieved successfully.',
    })
    .input(
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(LabelsOutputBodySchema),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      tags: ['labels'],
      summary: 'Get label names',
      successDescription: 'Label names retrieved successfully via POST.',
    })
    .output(LabelsOutputBodySchema),
  getLabelNameValues: oc
    .route({
      method: 'GET',
      path: '/label/{name}/values',
      tags: ['labels'],
      summary: 'Get label values',
      successDescription: 'Label values retrieved successfully.',
    })
    .input(
      z.object({
        name: z.string(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(LabelValuesOutputBodySchema),
  getSearchMetricNames: oc
    .route({
      method: 'GET',
      path: '/search/metric_names',
      tags: ['metadata'],
      summary: 'Search metric names',
      successDescription: 'Metric names streamed successfully.',
    })
    .input(
      z.object({
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        include_metadata: z.stringbool().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
  postSearchMetricNames: oc.route({
    method: 'POST',
    path: '/search/metric_names',
    tags: ['metadata'],
    summary: 'Search metric names',
    successDescription: 'Metric names streamed successfully via POST.',
  }),
  getSearchLabelNames: oc
    .route({
      method: 'GET',
      path: '/search/label_names',
      tags: ['labels'],
      summary: 'Search label names',
      successDescription: 'Label names streamed successfully.',
    })
    .input(
      z.object({
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
  postSearchLabelNames: oc.route({
    method: 'POST',
    path: '/search/label_names',
    tags: ['labels'],
    summary: 'Search label names',
    successDescription: 'Label names streamed successfully via POST.',
  }),
  getSearchLabelValues: oc
    .route({
      method: 'GET',
      path: '/search/label_values',
      tags: ['labels'],
      summary: 'Search label values',
      successDescription: 'Label values streamed successfully.',
    })
    .input(
      z.object({
        label: z.string().exactOptional(),
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
  postSearchLabelValues: oc.route({
    method: 'POST',
    path: '/search/label_values',
    tags: ['labels'],
    summary: 'Search label values',
    successDescription: 'Label values streamed successfully via POST.',
  }),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['series'],
      summary: 'Find series by label matchers',
      successDescription: 'Series returned matching the provided label matchers.',
    })
    .input(
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        'match[]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(SeriesOutputBodySchema),
  postSeries: oc
    .route({
      method: 'POST',
      path: '/series',
      tags: ['series'],
      summary: 'Find series by label matchers',
      successDescription: 'Series returned matching the provided label matchers via POST.',
    })
    .output(SeriesOutputBodySchema),
  getMetadata: oc
    .route({
      method: 'GET',
      path: '/metadata',
      tags: ['metadata'],
      summary: 'Get metadata',
      successDescription: 'Metric metadata retrieved successfully.',
    })
    .input(
      z.object({
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit_per_metric: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        metric: z.string().exactOptional(),
      }),
    )
    .output(MetadataOutputBodySchema),
  getScrapePools: oc
    .route({
      method: 'GET',
      path: '/scrape_pools',
      tags: ['targets'],
      summary: 'Get scrape pools',
      successDescription: 'Scrape pools retrieved successfully.',
    })
    .output(ScrapePoolsOutputBodySchema),
  getScrapePoolsConfig: oc
    .route({
      method: 'GET',
      path: '/scrape_pools/config',
      tags: ['targets'],
      summary: 'Get scrape pool configuration',
      successDescription: 'Scrape pool configuration retrieved successfully.',
    })
    .input(z.object({ scrapePool: z.string() }))
    .output(ScrapePoolConfigOutputBodySchema),
  getTargets: oc
    .route({
      method: 'GET',
      path: '/targets',
      tags: ['targets'],
      summary: 'Get targets',
      successDescription: 'Target discovery information retrieved successfully.',
    })
    .input(z.object({ scrapePool: z.string().exactOptional(), state: z.string().exactOptional() }))
    .output(TargetsOutputBodySchema),
  getTargetsMetadata: oc
    .route({
      method: 'GET',
      path: '/targets/metadata',
      tags: ['targets'],
      summary: 'Get targets metadata',
      successDescription: 'Target metadata retrieved successfully.',
    })
    .input(
      z.object({
        match_target: z.string().exactOptional(),
        metric: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(TargetMetadataOutputBodySchema),
  getTargetsRelabelSteps: oc
    .route({
      method: 'GET',
      path: '/targets/relabel_steps',
      tags: ['targets'],
      summary: 'Get targets relabel steps',
      successDescription: 'Relabel steps retrieved successfully.',
    })
    .input(z.object({ scrapePool: z.string(), labels: z.string() }))
    .output(TargetRelabelStepsOutputBodySchema),
  getRules: oc
    .route({
      method: 'GET',
      path: '/rules',
      tags: ['rules'],
      summary: 'Get alerting and recording rules',
      successDescription: 'Rules retrieved successfully.',
    })
    .input(
      z.object({
        type: z.string().exactOptional(),
        'rule_name[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'rule_group[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'file[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'match[]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude_alerts: z.string().exactOptional(),
        group_limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        group_next_token: z.string().exactOptional(),
      }),
    )
    .output(RulesOutputBodySchema),
  getAlerts: oc
    .route({
      method: 'GET',
      path: '/alerts',
      tags: ['alerts'],
      summary: 'Get active alerts',
      successDescription: 'Active alerts retrieved successfully.',
    })
    .output(AlertsOutputBodySchema),
  getAlertmanagers: oc
    .route({
      method: 'GET',
      path: '/alertmanagers',
      tags: ['alerts'],
      summary: 'Get Alertmanager discovery',
      successDescription: 'Alertmanager targets retrieved successfully.',
    })
    .output(AlertmanagersOutputBodySchema),
  getStatusConfig: oc
    .route({
      method: 'GET',
      path: '/status/config',
      tags: ['status'],
      summary: 'Get status config',
      successDescription: 'Configuration retrieved successfully.',
    })
    .output(StatusConfigOutputBodySchema),
  getStatusRuntimeinfo: oc
    .route({
      method: 'GET',
      path: '/status/runtimeinfo',
      tags: ['status'],
      summary: 'Get status runtimeinfo',
      successDescription: 'Runtime information retrieved successfully.',
    })
    .output(StatusRuntimeInfoOutputBodySchema),
  getStatusBuildinfo: oc
    .route({
      method: 'GET',
      path: '/status/buildinfo',
      tags: ['status'],
      summary: 'Get status buildinfo',
      successDescription: 'Build information retrieved successfully.',
    })
    .output(StatusBuildInfoOutputBodySchema),
  getStatusFlags: oc
    .route({
      method: 'GET',
      path: '/status/flags',
      tags: ['status'],
      summary: 'Get status flags',
      successDescription: 'Command-line flags retrieved successfully.',
    })
    .output(StatusFlagsOutputBodySchema),
  getStatusTsdb: oc
    .route({
      method: 'GET',
      path: '/status/tsdb',
      tags: ['status'],
      summary: 'Get TSDB status',
      successDescription: 'TSDB status retrieved successfully.',
    })
    .input(z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
    .output(StatusTSDBOutputBodySchema),
  getStatusTsdbBlocks: oc
    .route({
      method: 'GET',
      path: '/status/tsdb/blocks',
      tags: ['status'],
      summary: 'Get TSDB blocks information',
      successDescription: 'TSDB blocks information retrieved successfully.',
    })
    .output(StatusTSDBBlocksOutputBodySchema),
  getStatusWalreplay: oc
    .route({
      method: 'GET',
      path: '/status/walreplay',
      tags: ['status'],
      summary: 'Get status walreplay',
      successDescription: 'WAL replay status retrieved successfully.',
    })
    .output(StatusWALReplayOutputBodySchema),
  getStatusSelfMetrics: oc
    .route({
      method: 'GET',
      path: '/status/self_metrics',
      tags: ['status'],
      summary: 'Get Prometheus self-instrumentation metrics',
      description:
        "Returns Prometheus' own instrumentation metrics from its internal client registry, as structured JSON. Supports optional regex filtering via the metric_name_pattern parameter.",
      successDescription: 'Self metrics retrieved successfully.',
    })
    .input(z.object({ metric_name_pattern: z.string().exactOptional() }))
    .output(StatusSelfMetricsOutputBodySchema),
  postAdminTsdbDeleteSeries: oc
    .route({
      method: 'POST',
      path: '/admin/tsdb/delete_series',
      tags: ['admin'],
      summary: 'Delete series matching selectors',
      description: 'Deletes data for a selection of series in a time range.',
      successDescription: 'Series deleted successfully.',
    })
    .input(
      z.object({
        'match[]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSeriesOutputBodySchema),
  putAdminTsdbDeleteSeries: oc
    .route({
      method: 'PUT',
      path: '/admin/tsdb/delete_series',
      tags: ['admin'],
      summary: 'Delete series matching selectors via PUT',
      description: 'Deletes data for a selection of series in a time range using PUT method.',
      successDescription: 'Series deleted successfully via PUT.',
    })
    .input(
      z.object({
        'match[]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSeriesOutputBodySchema),
  postAdminTsdbCleanTombstones: oc
    .route({
      method: 'POST',
      path: '/admin/tsdb/clean_tombstones',
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB',
      description: 'Removes deleted data from disk and cleans up existing tombstones.',
      successDescription: 'Tombstones cleaned successfully.',
    })
    .output(CleanTombstonesOutputBodySchema),
  putAdminTsdbCleanTombstones: oc
    .route({
      method: 'PUT',
      path: '/admin/tsdb/clean_tombstones',
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB via PUT',
      description:
        'Removes deleted data from disk and cleans up existing tombstones using PUT method.',
      successDescription: 'Tombstones cleaned successfully via PUT.',
    })
    .output(CleanTombstonesOutputBodySchema),
  postAdminTsdbSnapshot: oc
    .route({
      method: 'POST',
      path: '/admin/tsdb/snapshot',
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB',
      description: 'Creates a snapshot of all current data.',
      successDescription: 'Snapshot created successfully.',
    })
    .input(z.object({ skip_head: z.string().exactOptional() }))
    .output(SnapshotOutputBodySchema),
  putAdminTsdbSnapshot: oc
    .route({
      method: 'PUT',
      path: '/admin/tsdb/snapshot',
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB via PUT',
      description: 'Creates a snapshot of all current data using PUT method.',
      successDescription: 'Snapshot created successfully via PUT.',
    })
    .input(z.object({ skip_head: z.string().exactOptional() }))
    .output(SnapshotOutputBodySchema),
  postRead: oc.route({
    method: 'POST',
    path: '/read',
    tags: ['remote'],
    summary: 'Remote read endpoint',
    description:
      'Prometheus remote read endpoint for federated queries. Accepts and returns Protocol Buffer encoded data.',
    successStatus: 204,
  }),
  postWrite: oc.route({
    method: 'POST',
    path: '/write',
    tags: ['remote'],
    summary: 'Remote write endpoint',
    description:
      'Prometheus remote write endpoint for sending metrics. Accepts Protocol Buffer encoded write requests.',
    successStatus: 204,
  }),
  postOtlpV1Metrics: oc.route({
    method: 'POST',
    path: '/otlp/v1/metrics',
    tags: ['otlp'],
    summary: 'OTLP metrics write endpoint',
    description:
      'OpenTelemetry Protocol metrics ingestion endpoint. Accepts OTLP/HTTP metrics in Protocol Buffer format.',
    successStatus: 204,
  }),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['notifications'],
      summary: 'Get notifications',
      successDescription: 'Notifications retrieved successfully.',
    })
    .output(NotificationsOutputBodySchema),
  getFeatures: oc
    .route({
      method: 'GET',
      path: '/features',
      tags: ['features'],
      summary: 'Get features',
      successDescription: 'Feature flags retrieved successfully.',
    })
    .output(FeaturesOutputBodySchema),
}
