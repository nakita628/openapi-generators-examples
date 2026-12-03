import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
  PrometheusTypesQueryResultSchema,
  TypesIndexNameSchema,
} from '../components'

const t = initTRPC.create()

export const prometheusRouter = t.router({
  getPrometheusApiV1LabelNameValues: t.procedure
    .input(
      v.object({
        name: v.string(),
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1LabelNameValues: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        name: v.string(),
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Labels: t.procedure
    .input(
      v.object({
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Labels: t.procedure
    .input(
      v.object({
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Labels: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Labels: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        'match[]': v.optional(v.array(v.string())),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Metadata: t.procedure
    .input(
      v.object({
        metric: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        limit_per_metric: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Metadata: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        metric: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        limit_per_metric: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Query: t.procedure
    .input(
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Query: t.procedure
    .input(
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Query: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Query: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryExemplars: t.procedure
    .input(
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryExemplars: t.procedure
    .input(
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryRange: t.procedure
    .input(
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryRange: t.procedure
    .input(
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.optional(v.number(), 0),
        timeout: v.optional(v.string(), '2m'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Write: t.procedure
    .input(PrometheusRemoteWritePrometheusWriteMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetApiV1Write: t.procedure
    .input(
      v.object({
        dataset: v.optional(v.string(), 'generic'),
        body: PrometheusRemoteWritePrometheusWriteMessageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetNamespaceApiV1Write: t.procedure
    .input(
      v.object({
        dataset: v.optional(v.string(), 'generic'),
        namespace: v.optional(v.string(), 'default'),
        body: PrometheusRemoteWritePrometheusWriteMessageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Series: t.procedure
    .input(
      v.object({
        'match[]': v.array(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Series: t.procedure
    .input(
      v.object({
        'match[]': v.array(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Series: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        'match[]': v.array(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Series: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        'match[]': v.array(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.optional(v.number(), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1StatusBuildinfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1StatusBuildinfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
