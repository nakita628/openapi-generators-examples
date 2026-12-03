import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label values.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1LabelNameValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          name: Schema.String,
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label values.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Labels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label names.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Labels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label names.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Labels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label names.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Labels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.String).annotate({ description: 'The sorted label names.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Metadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          limit_per_metric: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Record(
            Schema.String,
            Schema.Array(PrometheusMetadataMetricMetadataSchema),
          ).annotate({ description: 'The metadata entries, keyed by metric name.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Metadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          metric: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          limit_per_metric: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Record(
            Schema.String,
            Schema.Array(PrometheusMetadataMetricMetadataSchema),
          ).annotate({ description: 'The metadata entries, keyed by metric name.' }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Query: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Query: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Query: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Query: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryExemplars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(PrometheusQueryExemplarsExemplarSeriesSchema).annotate({
            description: 'The exemplars, grouped by series.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryExemplars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(PrometheusQueryExemplarsExemplarSeriesSchema).annotate({
            description: 'The exemplars, grouped by series.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(PrometheusQueryExemplarsExemplarSeriesSchema).annotate({
            description: 'The exemplars, grouped by series.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(PrometheusQueryExemplarsExemplarSeriesSchema).annotate({
            description: 'The exemplars, grouped by series.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: PrometheusTypesQueryResultSchema,
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Write: t.procedure
    .input(Schema.toStandardSchemaV1(PrometheusRemoteWritePrometheusWriteMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetApiV1Write: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('generic'))),
          body: PrometheusRemoteWritePrometheusWriteMessageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetNamespaceApiV1Write: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('generic'))),
          namespace: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))),
          body: PrometheusRemoteWritePrometheusWriteMessageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description: 'The label sets of the matching series.',
          }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description: 'The label sets of the matching series.',
          }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description: 'The label sets of the matching series.',
          }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({ description: 'The status of the request: `success`.' }),
          data: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description: 'The label sets of the matching series.',
          }),
          warnings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warnings, such as a notice that the results were truncated because of `limit`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1StatusBuildinfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({
            description: 'The status of the request. It is always `success`.',
          }),
          data: PrometheusStatusBuildinfoBuildInfoSchema.annotate({
            description: 'The Elasticsearch build information.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1StatusBuildinfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({
            description: 'The status of the request. It is always `success`.',
          }),
          data: PrometheusStatusBuildinfoBuildInfoSchema.annotate({
            description: 'The Elasticsearch build information.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
