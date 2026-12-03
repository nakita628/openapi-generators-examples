import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsId = os.getTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsId = os.deleteTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsIdEntityType = os.getTagsIdEntityType.handler(async ({ input }) => { throw new Error('Not implemented') })
