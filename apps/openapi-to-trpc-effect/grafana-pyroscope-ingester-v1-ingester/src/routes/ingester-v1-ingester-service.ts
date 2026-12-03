import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1FlushRequestSchema,
  IngesterV1FlushResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ingesterV1IngesterServiceRouter = t.router({
  postIngesterV1IngesterServiceBlockMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1BlockMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1BlockMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceFlush: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1FlushRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1FlushResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceGetBlockStats: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1GetBlockStatsRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1GetBlockStatsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceGetProfileStats: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1GetProfileStatsRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1GetProfileStatsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceLabelNames: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelNamesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelNamesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceLabelValues: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelValuesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceProfileTypes: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1ProfileTypesRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1ProfileTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServicePush: t.procedure
    .input(Schema.toStandardSchemaV1(PushV1PushRequestSchema))
    .output(Schema.toStandardSchemaV1(PushV1PushResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceSeries: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1SeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1SeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
