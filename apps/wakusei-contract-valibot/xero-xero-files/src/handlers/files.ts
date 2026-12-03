import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiles = os.getFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFiles = os.postFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileId = os.getFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFilesFileId = os.putFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesFileId = os.deleteFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesFolderId = os.postFilesFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdContent = os.getFilesFileIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdAssociations = os.getFilesFileIdAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFilesFileIdAssociations = os.postFilesFileIdAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFilesFileIdAssociationsObjectId =
  os.deleteFilesFileIdAssociationsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
