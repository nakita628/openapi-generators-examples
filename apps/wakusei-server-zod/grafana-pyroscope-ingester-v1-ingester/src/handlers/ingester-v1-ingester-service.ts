import { os } from '@orpc/server'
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

export const postIngesterV1IngesterServiceBlockMetadata = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/BlockMetadata',
    tags: ['ingester.v1.IngesterService'],
    summary: 'BlockMetadata',
    successDescription: 'Success',
  })
  .input(IngesterV1BlockMetadataRequestSchema)
  .output(IngesterV1BlockMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceFlush = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/Flush',
    tags: ['ingester.v1.IngesterService'],
    summary: 'Flush',
    successDescription: 'Success',
  })
  .input(IngesterV1FlushRequestSchema)
  .output(IngesterV1FlushResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceGetBlockStats = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/GetBlockStats',
    tags: ['ingester.v1.IngesterService'],
    summary: 'GetBlockStats',
    successDescription: 'Success',
  })
  .input(IngesterV1GetBlockStatsRequestSchema)
  .output(IngesterV1GetBlockStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceGetProfileStats = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/GetProfileStats',
    tags: ['ingester.v1.IngesterService'],
    summary: 'GetProfileStats returns profile stats for the current tenant.',
    description: 'GetProfileStats returns profile stats for the current tenant.',
    successDescription: 'Success',
  })
  .input(TypesV1GetProfileStatsRequestSchema)
  .output(TypesV1GetProfileStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceLabelNames = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/LabelNames',
    tags: ['ingester.v1.IngesterService'],
    summary: 'LabelNames',
    successDescription: 'Success',
  })
  .input(TypesV1LabelNamesRequestSchema)
  .output(TypesV1LabelNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceLabelValues = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/LabelValues',
    tags: ['ingester.v1.IngesterService'],
    summary: 'LabelValues',
    successDescription: 'Success',
  })
  .input(TypesV1LabelValuesRequestSchema)
  .output(TypesV1LabelValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceProfileTypes = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/ProfileTypes',
    tags: ['ingester.v1.IngesterService'],
    summary:
      'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
    description:
      'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
    successDescription: 'Success',
  })
  .input(IngesterV1ProfileTypesRequestSchema)
  .output(IngesterV1ProfileTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServicePush = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/Push',
    tags: ['ingester.v1.IngesterService'],
    summary: 'Push',
    successDescription: 'Success',
  })
  .input(PushV1PushRequestSchema)
  .output(PushV1PushResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngesterV1IngesterServiceSeries = os
  .route({
    method: 'POST',
    path: '/ingester.v1.IngesterService/Series',
    tags: ['ingester.v1.IngesterService'],
    summary: 'Series',
    successDescription: 'Success',
  })
  .input(IngesterV1SeriesRequestSchema)
  .output(IngesterV1SeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
