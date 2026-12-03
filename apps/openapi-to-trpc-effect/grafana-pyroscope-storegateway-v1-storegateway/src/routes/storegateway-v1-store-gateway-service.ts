import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const storegatewayV1StoreGatewayServiceRouter = t.router({
  postStoregatewayV1StoreGatewayServiceBlockMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1BlockMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1BlockMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceGetBlockStats: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1GetBlockStatsRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1GetBlockStatsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceLabelNames: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelNamesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelNamesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceLabelValues: t.procedure
    .input(Schema.toStandardSchemaV1(TypesV1LabelValuesRequestSchema))
    .output(Schema.toStandardSchemaV1(TypesV1LabelValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceProfileTypes: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1ProfileTypesRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1ProfileTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceSeries: t.procedure
    .input(Schema.toStandardSchemaV1(IngesterV1SeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(IngesterV1SeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
