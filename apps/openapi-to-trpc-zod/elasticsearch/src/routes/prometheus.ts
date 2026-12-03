import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label values.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1LabelNameValues: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        name: z.string(),
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label values.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Labels: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label names.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Labels: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label names.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Labels: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label names.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Labels: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        'match[]': z.array(z.string()).exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z.array(z.string()).meta({ description: 'The sorted label names.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Metadata: t.procedure
    .input(
      z.object({
        metric: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        limit_per_metric: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .record(z.string(), z.array(PrometheusMetadataMetricMetadataSchema))
          .meta({ description: 'The metadata entries, keyed by metric name.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Metadata: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        metric: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        limit_per_metric: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .record(z.string(), z.array(PrometheusMetadataMetricMetadataSchema))
          .meta({ description: 'The metadata entries, keyed by metric name.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Query: t.procedure
    .input(
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Query: t.procedure
    .input(
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Query: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Query: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryExemplars: t.procedure
    .input(
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(PrometheusQueryExemplarsExemplarSeriesSchema)
          .meta({ description: 'The exemplars, grouped by series.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryExemplars: t.procedure
    .input(
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(PrometheusQueryExemplarsExemplarSeriesSchema)
          .meta({ description: 'The exemplars, grouped by series.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(PrometheusQueryExemplarsExemplarSeriesSchema)
          .meta({ description: 'The exemplars, grouped by series.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(PrometheusQueryExemplarsExemplarSeriesSchema)
          .meta({ description: 'The exemplars, grouped by series.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryRange: t.procedure
    .input(
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryRange: t.procedure
    .input(
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z.number().default(0).exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: PrometheusTypesQueryResultSchema,
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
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
      z.object({
        dataset: z.string().default('generic'),
        body: PrometheusRemoteWritePrometheusWriteMessageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetNamespaceApiV1Write: t.procedure
    .input(
      z.object({
        dataset: z.string().default('generic'),
        namespace: z.string().default('default'),
        body: PrometheusRemoteWritePrometheusWriteMessageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Series: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(z.record(z.string(), z.string()))
          .meta({ description: 'The label sets of the matching series.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Series: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(z.record(z.string(), z.string()))
          .meta({ description: 'The label sets of the matching series.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Series: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        'match[]': z.array(z.string()),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(z.record(z.string(), z.string()))
          .meta({ description: 'The label sets of the matching series.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Series: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        'match[]': z.array(z.string()),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z.number().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the request: `success`.' }),
        data: z
          .array(z.record(z.string(), z.string()))
          .meta({ description: 'The label sets of the matching series.' }),
        warnings: z
          .array(z.string())
          .meta({
            description:
              'Warnings, such as a notice that the results were truncated because of `limit`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1StatusBuildinfo: t.procedure
    .output(
      z.object({
        status: z
          .string()
          .meta({ description: 'The status of the request. It is always `success`.' }),
        data: PrometheusStatusBuildinfoBuildInfoSchema.meta({
          description: 'The Elasticsearch build information.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1StatusBuildinfo: t.procedure
    .input(z.object({ index: TypesIndexNameSchema }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ description: 'The status of the request. It is always `success`.' }),
        data: PrometheusStatusBuildinfoBuildInfoSchema.meta({
          description: 'The Elasticsearch build information.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
