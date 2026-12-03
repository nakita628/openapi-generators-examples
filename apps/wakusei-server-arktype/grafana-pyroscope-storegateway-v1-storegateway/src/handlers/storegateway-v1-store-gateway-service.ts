import { os } from '@orpc/server'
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

export const postStoregatewayV1StoreGatewayServiceBlockMetadata = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/BlockMetadata',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary: 'BlockMetadata',
    successDescription: 'Success',
  })
  .input(IngesterV1BlockMetadataRequestSchema)
  .output(IngesterV1BlockMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoregatewayV1StoreGatewayServiceGetBlockStats = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/GetBlockStats',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary: 'GetBlockStats',
    successDescription: 'Success',
  })
  .input(IngesterV1GetBlockStatsRequestSchema)
  .output(IngesterV1GetBlockStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoregatewayV1StoreGatewayServiceLabelNames = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/LabelNames',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary: 'LabelNames',
    successDescription: 'Success',
  })
  .input(TypesV1LabelNamesRequestSchema)
  .output(TypesV1LabelNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoregatewayV1StoreGatewayServiceLabelValues = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/LabelValues',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary: 'LabelValues',
    successDescription: 'Success',
  })
  .input(TypesV1LabelValuesRequestSchema)
  .output(TypesV1LabelValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoregatewayV1StoreGatewayServiceProfileTypes = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/ProfileTypes',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary:
      'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
    description:
      'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
    successDescription: 'Success',
  })
  .input(IngesterV1ProfileTypesRequestSchema)
  .output(IngesterV1ProfileTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoregatewayV1StoreGatewayServiceSeries = os
  .route({
    method: 'POST',
    path: '/storegateway.v1.StoreGatewayService/Series',
    tags: ['storegateway.v1.StoreGatewayService'],
    summary: 'Series',
    successDescription: 'Success',
  })
  .input(IngesterV1SeriesRequestSchema)
  .output(IngesterV1SeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
