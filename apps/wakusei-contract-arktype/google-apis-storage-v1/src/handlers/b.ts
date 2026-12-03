import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getB = os.getB.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postB = os.postB.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucket = os.getBBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucket = os.putBBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucket = os.deleteBBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBBucket = os.patchBBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketAcl = os.getBBucketAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketAcl = os.postBBucketAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketAclEntity = os.getBBucketAclEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucketAclEntity = os.putBBucketAclEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucketAclEntity = os.deleteBBucketAclEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBBucketAclEntity = os.patchBBucketAclEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketAnywhereCaches = os.getBBucketAnywhereCaches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketAnywhereCaches = os.postBBucketAnywhereCaches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketAnywhereCachesAnywhereCacheId =
  os.getBBucketAnywhereCachesAnywhereCacheId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBBucketAnywhereCachesAnywhereCacheId =
  os.patchBBucketAnywhereCachesAnywhereCacheId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketAnywhereCachesAnywhereCacheIdDisable =
  os.postBBucketAnywhereCachesAnywhereCacheIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketAnywhereCachesAnywhereCacheIdPause =
  os.postBBucketAnywhereCachesAnywhereCacheIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketAnywhereCachesAnywhereCacheIdResume =
  os.postBBucketAnywhereCachesAnywhereCacheIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketDefaultObjectAcl = os.getBBucketDefaultObjectAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketDefaultObjectAcl = os.postBBucketDefaultObjectAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketDefaultObjectAclEntity = os.getBBucketDefaultObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBBucketDefaultObjectAclEntity = os.putBBucketDefaultObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBBucketDefaultObjectAclEntity = os.deleteBBucketDefaultObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBBucketDefaultObjectAclEntity = os.patchBBucketDefaultObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketFolders = os.getBBucketFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketFolders = os.postBBucketFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketFoldersFolder = os.getBBucketFoldersFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucketFoldersFolder = os.deleteBBucketFoldersFolder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder =
  os.postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketIam = os.getBBucketIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucketIam = os.putBBucketIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketIamTestPermissions = os.getBBucketIamTestPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketLockRetentionPolicy = os.postBBucketLockRetentionPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketManagedFolders = os.getBBucketManagedFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketManagedFolders = os.postBBucketManagedFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketManagedFoldersManagedFolder =
  os.getBBucketManagedFoldersManagedFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucketManagedFoldersManagedFolder =
  os.deleteBBucketManagedFoldersManagedFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketManagedFoldersManagedFolderIam =
  os.getBBucketManagedFoldersManagedFolderIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucketManagedFoldersManagedFolderIam =
  os.putBBucketManagedFoldersManagedFolderIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketManagedFoldersManagedFolderIamTestPermissions =
  os.getBBucketManagedFoldersManagedFolderIamTestPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketNotificationConfigs = os.getBBucketNotificationConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketNotificationConfigs = os.postBBucketNotificationConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketNotificationConfigsNotification =
  os.getBBucketNotificationConfigsNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucketNotificationConfigsNotification =
  os.deleteBBucketNotificationConfigsNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketO = os.getBBucketO.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketO = os.postBBucketO.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketOBulkRestore = os.postBBucketOBulkRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketOWatch = os.postBBucketOWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketOObject = os.getBBucketOObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucketOObject = os.putBBucketOObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBBucketOObject = os.deleteBBucketOObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBBucketOObject = os.patchBBucketOObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketOObjectAcl = os.getBBucketOObjectAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBBucketOObjectAcl = os.postBBucketOObjectAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketOObjectAclEntity = os.getBBucketOObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBBucketOObjectAclEntity = os.putBBucketOObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBBucketOObjectAclEntity = os.deleteBBucketOObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBBucketOObjectAclEntity = os.patchBBucketOObjectAclEntity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketOObjectIam = os.getBBucketOObjectIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBBucketOObjectIam = os.putBBucketOObjectIam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketOObjectIamTestPermissions = os.getBBucketOObjectIamTestPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketOObjectRestore = os.postBBucketOObjectRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBBucketOperations = os.getBBucketOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBBucketOperationsOperationId = os.getBBucketOperationsOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBBucketOperationsOperationIdCancel =
  os.postBBucketOperationsOperationIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBDestinationBucketODestinationObjectCompose =
  os.postBDestinationBucketODestinationObjectCompose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject =
  os.postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject =
  os.postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
