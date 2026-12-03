import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStoriesStoryGid = os.getStoriesStoryGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStoriesStoryGid = os.putStoriesStoryGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStoriesStoryGid = os.deleteStoriesStoryGid.handler(async ({ input }) => { throw new Error('Not implemented') })
