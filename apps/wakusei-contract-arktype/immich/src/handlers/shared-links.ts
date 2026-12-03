import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSharedLinks = os.getSharedLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharedLinks = os.postSharedLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharedLinksLogin = os.postSharedLinksLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharedLinksMe = os.getSharedLinksMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharedLinksId = os.getSharedLinksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSharedLinksId = os.deleteSharedLinksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSharedLinksId = os.patchSharedLinksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSharedLinksIdAssets = os.putSharedLinksIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSharedLinksIdAssets = os.deleteSharedLinksIdAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
