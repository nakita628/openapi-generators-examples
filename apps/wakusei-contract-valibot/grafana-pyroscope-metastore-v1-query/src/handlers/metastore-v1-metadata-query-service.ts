import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetastoreV1MetadataQueryServiceQueryMetadata =
  os.postMetastoreV1MetadataQueryServiceQueryMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetastoreV1MetadataQueryServiceQueryMetadataLabels =
  os.postMetastoreV1MetadataQueryServiceQueryMetadataLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
