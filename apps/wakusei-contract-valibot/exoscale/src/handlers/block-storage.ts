import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putBlockStorageIdAttach = os.putBlockStorageIdAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockStorageId = os.getBlockStorageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBlockStorageId = os.putBlockStorageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlockStorageId = os.deleteBlockStorageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlockStorageIdCreateSnapshot = os.postBlockStorageIdCreateSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBlockStorageIdResizeVolume = os.putBlockStorageIdResizeVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBlockStorageIdDetach = os.putBlockStorageIdDetach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockStorage = os.getBlockStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlockStorage = os.postBlockStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
