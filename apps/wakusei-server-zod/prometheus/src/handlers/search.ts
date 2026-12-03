import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearchMetricNames = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchMetricNames = os
  .route({
    method: 'POST',
    path: '/search/metric_names',
    tags: ['metadata'],
    summary: 'Search metric names',
    successDescription: 'Metric names streamed successfully via POST.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchLabelNames = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchLabelNames = os
  .route({
    method: 'POST',
    path: '/search/label_names',
    tags: ['labels'],
    summary: 'Search label names',
    successDescription: 'Label names streamed successfully via POST.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchLabelValues = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchLabelValues = os
  .route({
    method: 'POST',
    path: '/search/label_values',
    tags: ['labels'],
    summary: 'Search label values',
    successDescription: 'Label values streamed successfully via POST.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
