import { os } from '@orpc/server'
import {
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
} from '../components'

export const postMetastoreV1MetadataQueryServiceQueryMetadata = os
  .route({
    method: 'POST',
    path: '/metastore.v1.MetadataQueryService/QueryMetadata',
    tags: ['metastore.v1.MetadataQueryService'],
    summary: 'QueryMetadata',
    successDescription: 'Success',
  })
  .input(MetastoreV1QueryMetadataRequestSchema)
  .output(MetastoreV1QueryMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1MetadataQueryServiceQueryMetadataLabels = os
  .route({
    method: 'POST',
    path: '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    tags: ['metastore.v1.MetadataQueryService'],
    summary: 'QueryMetadataLabels',
    successDescription: 'Success',
  })
  .input(MetastoreV1QueryMetadataLabelsRequestSchema)
  .output(MetastoreV1QueryMetadataLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
