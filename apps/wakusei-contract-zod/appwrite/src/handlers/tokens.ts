import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTokensBucketsBucketIdFilesFileId = os.getTokensBucketsBucketIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTokensBucketsBucketIdFilesFileId = os.postTokensBucketsBucketIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTokensTokenId = os.getTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTokensTokenId = os.deleteTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTokensTokenId = os.patchTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
