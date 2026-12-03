import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
  PrometheusTypesQueryResultSchema,
  TypesIndexNameSchema,
} from '../components'

export const getPrometheusApiV1LabelNameValues = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/label/{name}/values',
    tags: ['prometheus'],
    summary: 'Get Prometheus label values',
    description:
      'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      name: v.string(),
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label values.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1LabelNameValues = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/label/{name}/values',
    tags: ['prometheus'],
    summary: 'Get Prometheus label values',
    description:
      'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      name: v.string(),
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label values.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1Labels = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/labels',
    tags: ['prometheus'],
    summary: 'Get Prometheus label names',
    description:
      'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label names.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1Labels = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/labels',
    tags: ['prometheus'],
    summary: 'Get Prometheus label names',
    description:
      'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label names.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1Labels = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/labels',
    tags: ['prometheus'],
    summary: 'Get Prometheus label names',
    description:
      'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label names.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusIndexApiV1Labels = os
  .route({
    method: 'POST',
    path: '/_prometheus/{index}/api/v1/labels',
    tags: ['prometheus'],
    summary: 'Get Prometheus label names',
    description:
      'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      'match[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(v.array(v.string()), v.description('The sorted label names.')),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1Metadata = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/metadata',
    tags: ['prometheus'],
    summary: 'Get Prometheus metric metadata',
    description:
      'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      metric: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit_per_metric: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.record(v.string(), v.array(PrometheusMetadataMetricMetadataSchema)),
        v.description('The metadata entries, keyed by metric name.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1Metadata = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/metadata',
    tags: ['prometheus'],
    summary: 'Get Prometheus metric metadata',
    description:
      'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      metric: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit_per_metric: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.record(v.string(), v.array(PrometheusMetadataMetricMetadataSchema)),
        v.description('The metadata entries, keyed by metric name.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1Query = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/query',
    tags: ['prometheus'],
    summary: 'Run a PromQL instant query',
    description:
      'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1Query = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/query',
    tags: ['prometheus'],
    summary: 'Run a PromQL instant query',
    description:
      'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1Query = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/query',
    tags: ['prometheus'],
    summary: 'Run a PromQL instant query',
    description:
      'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusIndexApiV1Query = os
  .route({
    method: 'POST',
    path: '/_prometheus/{index}/api/v1/query',
    tags: ['prometheus'],
    summary: 'Run a PromQL instant query',
    description:
      'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1QueryExemplars = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/query_exemplars',
    tags: ['prometheus'],
    summary: 'Query Prometheus exemplars',
    description:
      'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      start: v.string(),
      end: v.string(),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(PrometheusQueryExemplarsExemplarSeriesSchema),
        v.description('The exemplars, grouped by series.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1QueryExemplars = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/query_exemplars',
    tags: ['prometheus'],
    summary: 'Query Prometheus exemplars',
    description:
      'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      start: v.string(),
      end: v.string(),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(PrometheusQueryExemplarsExemplarSeriesSchema),
        v.description('The exemplars, grouped by series.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1QueryExemplars = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/query_exemplars',
    tags: ['prometheus'],
    summary: 'Query Prometheus exemplars',
    description:
      'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      start: v.string(),
      end: v.string(),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(PrometheusQueryExemplarsExemplarSeriesSchema),
        v.description('The exemplars, grouped by series.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusIndexApiV1QueryExemplars = os
  .route({
    method: 'POST',
    path: '/_prometheus/{index}/api/v1/query_exemplars',
    tags: ['prometheus'],
    summary: 'Query Prometheus exemplars',
    description:
      'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      start: v.string(),
      end: v.string(),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(PrometheusQueryExemplarsExemplarSeriesSchema),
        v.description('The exemplars, grouped by series.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1QueryRange = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/query_range',
    tags: ['prometheus'],
    summary: 'Run a PromQL range query',
    description:
      'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      start: v.string(),
      end: v.string(),
      step: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1QueryRange = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/query_range',
    tags: ['prometheus'],
    summary: 'Run a PromQL range query',
    description:
      'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      query: v.string(),
      start: v.string(),
      end: v.string(),
      step: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1QueryRange = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/query_range',
    tags: ['prometheus'],
    summary: 'Run a PromQL range query',
    description:
      'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      start: v.string(),
      end: v.string(),
      step: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusIndexApiV1QueryRange = os
  .route({
    method: 'POST',
    path: '/_prometheus/{index}/api/v1/query_range',
    tags: ['prometheus'],
    summary: 'Run a PromQL range query',
    description:
      'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      query: v.string(),
      start: v.string(),
      end: v.string(),
      step: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(v.optional(v.string(), '2m')),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: PrometheusTypesQueryResultSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1Write = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/write',
    tags: ['prometheus'],
    summary: 'Ingest Prometheus remote write data',
    description:
      'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
  })
  .input(PrometheusRemoteWritePrometheusWriteMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusMetricsDatasetApiV1Write = os
  .route({
    method: 'POST',
    path: '/_prometheus/metrics/{dataset}/api/v1/write',
    tags: ['prometheus'],
    summary: 'Ingest Prometheus remote write data',
    description:
      'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
  })
  .input(v.object({ dataset: v.optional(v.string(), 'generic') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusMetricsDatasetNamespaceApiV1Write = os
  .route({
    method: 'POST',
    path: '/_prometheus/metrics/{dataset}/{namespace}/api/v1/write',
    tags: ['prometheus'],
    summary: 'Ingest Prometheus remote write data',
    description:
      'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
  })
  .input(
    v.object({
      dataset: v.optional(v.string(), 'generic'),
      namespace: v.optional(v.string(), 'default'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1Series = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/series',
    tags: ['prometheus'],
    summary: 'Find Prometheus series',
    description:
      'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(v.record(v.string(), v.string())),
        v.description('The label sets of the matching series.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusApiV1Series = os
  .route({
    method: 'POST',
    path: '/_prometheus/api/v1/series',
    tags: ['prometheus'],
    summary: 'Find Prometheus series',
    description:
      'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(v.record(v.string(), v.string())),
        v.description('The label sets of the matching series.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1Series = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/series',
    tags: ['prometheus'],
    summary: 'Find Prometheus series',
    description:
      'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(v.record(v.string(), v.string())),
        v.description('The label sets of the matching series.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrometheusIndexApiV1Series = os
  .route({
    method: 'POST',
    path: '/_prometheus/{index}/api/v1/series',
    tags: ['prometheus'],
    summary: 'Find Prometheus series',
    description:
      'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.description('The status of the request: `success`.')),
      data: v.pipe(
        v.array(v.record(v.string(), v.string())),
        v.description('The label sets of the matching series.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warnings, such as a notice that the results were truncated because of `limit`.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusApiV1StatusBuildinfo = os
  .route({
    method: 'GET',
    path: '/_prometheus/api/v1/status/buildinfo',
    tags: ['prometheus'],
    summary: 'Get Prometheus build information',
    description:
      'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
  })
  .output(
    v.object({
      status: v.pipe(
        v.string(),
        v.description('The status of the request. It is always `success`.'),
      ),
      data: v.pipe(
        PrometheusStatusBuildinfoBuildInfoSchema,
        v.description('The Elasticsearch build information.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrometheusIndexApiV1StatusBuildinfo = os
  .route({
    method: 'GET',
    path: '/_prometheus/{index}/api/v1/status/buildinfo',
    tags: ['prometheus'],
    summary: 'Get Prometheus build information',
    description:
      'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
  })
  .input(v.object({ index: TypesIndexNameSchema }))
  .output(
    v.object({
      status: v.pipe(
        v.string(),
        v.description('The status of the request. It is always `success`.'),
      ),
      data: v.pipe(
        PrometheusStatusBuildinfoBuildInfoSchema,
        v.description('The Elasticsearch build information.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
