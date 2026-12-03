import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagGid = os.getTagsTagGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsTagGid = os.putTagsTagGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagGid = os.deleteTagsTagGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagGidTasks = os.getTagsTagGidTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
