import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagId = os.getTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagId = os.deleteTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTagsTagId = os.patchTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagIdBookmarks = os.getTagsTagIdBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
