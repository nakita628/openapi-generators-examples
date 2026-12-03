import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChannelFoldersCreate = os.postChannelFoldersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelFolders = os.getChannelFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannelFolders = os.patchChannelFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannelFoldersChannelFolderId = os.patchChannelFoldersChannelFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
