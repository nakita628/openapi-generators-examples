import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuckets = os.getBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsMonitorCollectionsChangesRecords =
  os.getBucketsMonitorCollectionsChangesRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBidCollectionsCidChangeset = os.getBucketsBidCollectionsCidChangeset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIdCollections = os.getBucketsBucketIdCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIdCollectionsCollectionIdRecords =
  os.getBucketsBucketIdCollectionsCollectionIdRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBucketIdCollectionsCollectionIdRecordsId =
  os.getBucketsBucketIdCollectionsCollectionIdRecordsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment =
  os.postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment =
  os.deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBucketsBucketIdCollectionsId = os.getBucketsBucketIdCollectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIdGroups = os.getBucketsBucketIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBucketIdGroupsId = os.getBucketsBucketIdGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsId = os.getBucketsId.handler(async ({ input }) => { throw new Error('Not implemented') })
