import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTags = os.putTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsAssets = os.putTagsAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsId = os.getTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsId = os.putTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsId = os.deleteTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsIdAssets = os.putTagsIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsIdAssets = os.deleteTagsIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
