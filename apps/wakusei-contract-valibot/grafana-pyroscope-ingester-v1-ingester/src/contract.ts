import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postIngesterV1IngesterServiceBlockMetadata: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/BlockMetadata',
      tags: ['ingester.v1.IngesterService'],
      summary: 'BlockMetadata',
      successDescription: 'Success',
    })
    .input(IngesterV1BlockMetadataRequestSchema)
    .output(IngesterV1BlockMetadataResponseSchema),
  postIngesterV1IngesterServiceFlush: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/Flush',
      tags: ['ingester.v1.IngesterService'],
      summary: 'Flush',
      successDescription: 'Success',
    })
    .input(IngesterV1FlushRequestSchema)
    .output(IngesterV1FlushResponseSchema),
  postIngesterV1IngesterServiceGetBlockStats: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/GetBlockStats',
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetBlockStats',
      successDescription: 'Success',
    })
    .input(IngesterV1GetBlockStatsRequestSchema)
    .output(IngesterV1GetBlockStatsResponseSchema),
  postIngesterV1IngesterServiceGetProfileStats: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/GetProfileStats',
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetProfileStats returns profile stats for the current tenant.',
      description: 'GetProfileStats returns profile stats for the current tenant.',
      successDescription: 'Success',
    })
    .input(TypesV1GetProfileStatsRequestSchema)
    .output(TypesV1GetProfileStatsResponseSchema),
  postIngesterV1IngesterServiceLabelNames: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/LabelNames',
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelNames',
      successDescription: 'Success',
    })
    .input(TypesV1LabelNamesRequestSchema)
    .output(TypesV1LabelNamesResponseSchema),
  postIngesterV1IngesterServiceLabelValues: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/LabelValues',
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelValues',
      successDescription: 'Success',
    })
    .input(TypesV1LabelValuesRequestSchema)
    .output(TypesV1LabelValuesResponseSchema),
  postIngesterV1IngesterServiceProfileTypes: oc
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
    .output(IngesterV1ProfileTypesResponseSchema),
  postIngesterV1IngesterServicePush: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/Push',
      tags: ['ingester.v1.IngesterService'],
      summary: 'Push',
      successDescription: 'Success',
    })
    .input(PushV1PushRequestSchema)
    .output(PushV1PushResponseSchema),
  postIngesterV1IngesterServiceSeries: oc
    .route({
      method: 'POST',
      path: '/ingester.v1.IngesterService/Series',
      tags: ['ingester.v1.IngesterService'],
      summary: 'Series',
      successDescription: 'Success',
    })
    .input(IngesterV1SeriesRequestSchema)
    .output(IngesterV1SeriesResponseSchema),
}
