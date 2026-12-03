import { os } from '@orpc/server'
import {
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1AddBlockResponseSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
  MetastoreV1GetBlockMetadataResponseSchema,
} from '../components'

export const postMetastoreV1IndexServiceAddBlock = os
  .route({
    method: 'POST',
    path: '/metastore.v1.IndexService/AddBlock',
    tags: ['metastore.v1.IndexService'],
    summary: 'AddBlock',
    successDescription: 'Success',
  })
  .input(MetastoreV1AddBlockRequestSchema)
  .output(MetastoreV1AddBlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1IndexServiceGetBlockMetadata = os
  .route({
    method: 'POST',
    path: '/metastore.v1.IndexService/GetBlockMetadata',
    tags: ['metastore.v1.IndexService'],
    summary: 'GetBlockMetadata',
    successDescription: 'Success',
  })
  .input(MetastoreV1GetBlockMetadataRequestSchema)
  .output(MetastoreV1GetBlockMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
