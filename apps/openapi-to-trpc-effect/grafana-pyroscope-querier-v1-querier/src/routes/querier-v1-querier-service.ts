import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoogleV1ProfileSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1AnalyzeQueryResponseSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1DiffResponseSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1ProfileTypesResponseSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1QueryAnomaliesResponseSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectHeatmapResponseSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileResponseSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectMergeStacktracesResponseSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SelectSeriesResponseSchema,
  QuerierV1SeriesRequestSchema,
  QuerierV1SeriesResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const querierV1QuerierServiceRouter = t.router({
  postQuerierV1QuerierServiceAnalyzeQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1AnalyzeQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1AnalyzeQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceDiff: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1DiffRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1DiffResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceGetProfileStats: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1GetProfileStatsRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1GetProfileStatsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceLabelNames: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelNamesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelNamesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceLabelValues: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelValuesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceProfileTypes: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1ProfileTypesRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1ProfileTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceQueryAnomalies: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1QueryAnomaliesRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1QueryAnomaliesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectHeatmap: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SelectHeatmapRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1SelectHeatmapResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeProfile: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SelectMergeProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(GoogleV1ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeSpanProfile: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SelectMergeSpanProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1SelectMergeSpanProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeStacktraces: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SelectMergeStacktracesRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1SelectMergeStacktracesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectSeries: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SelectSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1SelectSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSeries: t.procedure
    .input(Schema.toStandardSchemaV1(QuerierV1SeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(QuerierV1SeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
