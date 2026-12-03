import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(IngesterV1BlockMetadataRequestSchema)
    .output(IngesterV1BlockMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceGetBlockStats: t.procedure
    .input(IngesterV1GetBlockStatsRequestSchema)
    .output(IngesterV1GetBlockStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceLabelNames: t.procedure
    .input(TypesV1LabelNamesRequestSchema)
    .output(TypesV1LabelNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceLabelValues: t.procedure
    .input(TypesV1LabelValuesRequestSchema)
    .output(TypesV1LabelValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceProfileTypes: t.procedure
    .input(IngesterV1ProfileTypesRequestSchema)
    .output(IngesterV1ProfileTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoregatewayV1StoreGatewayServiceSeries: t.procedure
    .input(IngesterV1SeriesRequestSchema)
    .output(IngesterV1SeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
