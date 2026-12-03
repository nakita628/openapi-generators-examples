import { oc } from '@orpc/contract'
import {
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1AddBlockResponseSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
  MetastoreV1GetBlockMetadataResponseSchema,
} from './components'

export const contract = {
  postMetastoreV1IndexServiceAddBlock: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.IndexService/AddBlock',
      tags: ['metastore.v1.IndexService'],
      summary: 'AddBlock',
      successDescription: 'Success',
    })
    .input(MetastoreV1AddBlockRequestSchema)
    .output(MetastoreV1AddBlockResponseSchema),
  postMetastoreV1IndexServiceGetBlockMetadata: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.IndexService/GetBlockMetadata',
      tags: ['metastore.v1.IndexService'],
      summary: 'GetBlockMetadata',
      successDescription: 'Success',
    })
    .input(MetastoreV1GetBlockMetadataRequestSchema)
    .output(MetastoreV1GetBlockMetadataResponseSchema),
}
