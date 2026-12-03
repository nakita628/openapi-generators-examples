import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRestoreKv = os.postRestoreKv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRestoreSql = os.postRestoreSql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRestoreBucketBucketID = os.postRestoreBucketBucketID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRestoreBucketMetadata = os.postRestoreBucketMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRestoreShardsShardID = os.postRestoreShardsShardID.handler(async ({ input }) => { throw new Error('Not implemented') })
