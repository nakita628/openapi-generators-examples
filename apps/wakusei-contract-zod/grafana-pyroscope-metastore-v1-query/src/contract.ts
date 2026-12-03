import { oc } from '@orpc/contract'
import {
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
} from './components'

export const contract = {
  postMetastoreV1MetadataQueryServiceQueryMetadata: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.MetadataQueryService/QueryMetadata',
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadata',
      successDescription: 'Success',
    })
    .input(MetastoreV1QueryMetadataRequestSchema)
    .output(MetastoreV1QueryMetadataResponseSchema),
  postMetastoreV1MetadataQueryServiceQueryMetadataLabels: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadataLabels',
      successDescription: 'Success',
    })
    .input(MetastoreV1QueryMetadataLabelsRequestSchema)
    .output(MetastoreV1QueryMetadataLabelsResponseSchema),
}
