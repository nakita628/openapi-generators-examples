import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStorageBuckets = os.getStorageBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStorageBuckets = os.postStorageBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStorageBucketsBucketId = os.getStorageBucketsBucketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putStorageBucketsBucketId = os.putStorageBucketsBucketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStorageBucketsBucketId = os.deleteStorageBucketsBucketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStorageBucketsBucketIdFiles = os.getStorageBucketsBucketIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStorageBucketsBucketIdFiles = os.postStorageBucketsBucketIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStorageBucketsBucketIdFilesFileId = os.getStorageBucketsBucketIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putStorageBucketsBucketIdFilesFileId = os.putStorageBucketsBucketIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStorageBucketsBucketIdFilesFileId =
  os.deleteStorageBucketsBucketIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStorageBucketsBucketIdFilesFileIdDownload =
  os.getStorageBucketsBucketIdFilesFileIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStorageBucketsBucketIdFilesFileIdPreview =
  os.getStorageBucketsBucketIdFilesFileIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStorageBucketsBucketIdFilesFileIdView =
  os.getStorageBucketsBucketIdFilesFileIdView.handler(async ({ input }) => { throw new Error('Not implemented') })
